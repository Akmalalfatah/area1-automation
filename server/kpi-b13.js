import {Readable} from 'node:stream'
import ExcelJS from 'exceljs'
import {NOP_ORDER,REGION_NOPS} from './constants.js'
import {buildMttrMetrics,MTTR_TARGETS_BY_COMPONENT} from './services.js'

const key=value=>String(value??'').trim().toUpperCase().replace(/[^A-Z0-9]/g,'')
const scalar=value=>value&&typeof value==='object'?('result' in value?value.result:'text' in value?value.text:'richText' in value?value.richText.map(x=>x.text).join(''):value):value
const nopKey=value=>key(String(value||'').replace(/^NOP\s+/i,''))
const canonicalNop=value=>NOP_ORDER.find(item=>nopKey(item)===nopKey(value))||null
const componentLabels={
  RESTORATIONIMPACTSERVICEINCIDENTALARM:'B_1',
  RESTORATIONPOTENTIALIMPACTSERVICENONINCIDENTALARMENVA:'B_2.1',
  RESTORATIONIMPACTSERVICENONINCIDENTALARMCONTROLLER:'B_2.2',
  RESTORATIONIMPACTSERVICENONINCIDENTALARMIMPACTSERVICEALARM:'B_2.3',
  RESTORATIONIMPACTSERVICEDEGRADEDSERVICEP2P3OTHERSALARM:'B_3'
}

// Input KPIData dapat berupa kode B.2.2 atau label SOW lengkap dengan variasi
// kapitalisasi, spasi, tanda baca, dan line break. Semua harus menuju kode yang sama.
export const normalizeComponent=value=>{
  const raw=String(value??'').trim(),text=key(raw),match=raw.toUpperCase().match(/^B?[\s_.]*([123](?:\.[123])?)/)
  const token=(match?.[1]||'').replace(/^B\.?/i,'')
  return ({1:'B_1','1.0':'B_1','2.1':'B_2.1','2.2':'B_2.2','2.3':'B_2.3',3:'B_3','3.0':'B_3'})[token]||componentLabels[text]||null
}
const severity=value=>{const text=String(value??'').trim().toUpperCase().replace(/[\s_-]+/g,' ');return ['CRITICAL','MAJOR','MINOR','LOW','VERY LOW'].includes(text)?text:null}
const dateValue=value=>{
  value=scalar(value)
  if(value instanceof Date&&!Number.isNaN(+value))return value.toISOString().slice(0,19)
  if(typeof value==='number'){const date=new Date(Date.UTC(1899,11,30)+value*86400000);return Number.isNaN(+date)?null:date.toISOString().slice(0,19)}
  const date=new Date(String(value||'').trim());return Number.isNaN(+date)?null:date.toISOString().slice(0,19)
}
const number=value=>{const result=Number(scalar(value));return Number.isFinite(result)&&result>=0?result:null}
// File KPIData satu tahun bisa >75 MB dan >600 ribu baris. workbook.xlsx.load()
// memuat seluruh XML ke satu string dan gagal untuk file sebesar itu, jadi file
// besar dibaca bertahap (streaming) baris per baris. File kecil tetap memakai
// load(): pembaca streaming ExcelJS tidak andal bila urutan isi zip tidak lazim
// (mis. sheet sebelum sharedStrings, seperti file yang ditulis ExcelJS sendiri).
const REQUIRED_HEADERS=['NOP','SOWNUM','SEVERITY','MTTRHOURS']
export const KPI_STREAM_THRESHOLD_BYTES=20*1024*1024
async function* loadedSheets(buffer){
  const workbook=new ExcelJS.Workbook()
  await workbook.xlsx.load(buffer)
  for(const sheet of workbook.worksheets)yield{name:sheet.name,rows:(function*(){for(let index=1;index<=sheet.rowCount;index++)yield sheet.getRow(index)})()}
}
async function* streamedSheets(buffer){
  const reader=new ExcelJS.stream.xlsx.WorkbookReader(Readable.from([buffer]),{sharedStrings:'cache',styles:'cache',hyperlinks:'ignore',worksheets:'emit'})
  // Cegah crash ExcelJS bila sheet terbaca sebelum xl/workbook.xml; nilai ini
  // ditimpa begitu workbook.xml terbaca.
  if(!reader.model)reader.model={}
  if(!reader.properties)reader.properties={model:{}}
  for await(const worksheet of reader)yield{name:worksheet.name,rows:worksheet}
}
export async function parseKpiB13(buffer,expectedRegion=null){
  const rows=[],issues=[];let sheetName=null,columns=null,worksheets=0
  const sheets=buffer.length>KPI_STREAM_THRESHOLD_BYTES?streamedSheets(buffer):loadedSheets(buffer)
  try{
    for await(const sheet of sheets){
      worksheets++
      // Setelah header ditemukan, sheet lain tetap harus dikonsumsi agar stream selesai.
      if(columns){for await(const _ of sheet.rows){}continue}
      let headerRow=0
      for await(const row of sheet.rows){
        if(!columns){
          if(row.number>25)continue
          const mapped={};row.eachCell((cell,column)=>mapped[key(scalar(cell.value))]=column)
          if(REQUIRED_HEADERS.every(name=>mapped[name])){columns=mapped;headerRow=row.number;sheetName=sheet.name||null}
          continue
        }
        if(row.number<=headerRow)continue
        const get=(...names)=>names.map(name=>columns[name]&&scalar(row.getCell(columns[name]).value)).find(value=>value!==null&&value!==undefined&&value!=='')??''
        const index=row.number,nop=canonicalNop(get('NOP')),sow=normalizeComponent(get('SOWNUM')),level=severity(get('SEVERITY')),mttr=number(get('MTTRHOURS'))
        if(!nop||!sow||!level||mttr===null){if(issues.length<500)issues.push({row:index,message:!nop?'NOP tidak dikenali':!sow?'SOW Num tidak dikenali':!level?'Severity tidak dikenali':'MTTR (Hours) tidak valid'});continue}
        const occurred_at=dateValue(get('DATEOCCURED')),period=occurred_at?occurred_at.slice(0,7):null
        rows.push({nop,component:sow,severity:level,mttr_hours:mttr,period,ticket_number:String(get('WOTICKETNO','INAPNO')).trim(),inap_no:String(get('INAPNO')).trim(),wo_ticket_no:String(get('WOTICKETNO')).trim(),site:String(get('SITE')).trim(),site_name:String(get('SITENAME')).trim(),sla:String(get('SLA')).trim(),occurred_at,cleared_at:dateValue(get('CLEAREDTIME','SITECLEAREDON')),fault_level:String(get('FAULTLEVEL')).trim(),root_cause:String(get('ROOTCAUSECATEGORY','ROOTCAUSE1','ROOTCAUSE2')).trim(),root_cause_category:String(get('ROOTCAUSECATEGORY')).trim(),root_cause_1:String(get('ROOTCAUSE1')).trim(),root_cause_2:String(get('ROOTCAUSE2')).trim(),pic:String(get('PICNAME')).trim(),source_row:index})
      }
    }
  }catch{throw Object.assign(new Error('File KPIData_B1-3 tidak dapat dibaca.'),{status:422})}
  if(!worksheets)throw Object.assign(new Error('File KPIData_B1-3 tidak dapat dibaca.'),{status:422})
  if(!columns)throw Object.assign(new Error(`Header KPIData_B1-3 tidak lengkap: ${REQUIRED_HEADERS.join(', ')}`),{status:422})
  if(!rows.length){const summary=Object.entries(issues.reduce((result,item)=>{result[item.message]=(result[item.message]||0)+1;return result},{})).map(([message,count])=>`${message}: ${count}`).join('; ');throw Object.assign(new Error(`Tidak ada baris KPIData B.1-B.3 yang valid.${summary?' '+summary:''}`),{status:422})}
  if(expectedRegion){
    const allowed=new Set(REGION_NOPS[expectedRegion]||[]),outside=[...new Set(rows.filter(row=>!allowed.has(row.nop)).map(row=>row.nop))]
    if(!allowed.size)throw Object.assign(new Error('Regional KPIData B.1-B.3 tidak dikenali.'),{status:422})
    if(outside.length)throw Object.assign(new Error(`Isi file tidak sesuai ${expectedRegion}: ditemukan ${outside.join(', ')}.`),{status:422})
  }
  const sourceDates=rows.map(row=>String(row.occurred_at||'').slice(0,10)).filter(value=>/^\d{4}-\d{2}-\d{2}$/.test(value)).sort()
  return {rows,row_count:rows.length,issues,sheet:sheetName,regional:expectedRegion,periods:[...new Set(rows.map(row=>row.period).filter(Boolean))].sort(),date_start:sourceDates[0]||null,date_end:sourceDates.at(-1)||null}
}

export function buildKpiB13Summaries(rows,nopNames,period=null){
  // Gunakan canonical NOP untuk setiap row maupun filter, bukan string mentah.
  // Ini mencegah "RANTAU  PRAPAT" atau "NOP Rantau Prapat" dianggap NOP lain.
  const aliases=new Map(nopNames.map(nop=>[nopKey(nop),nop])),grouped=new Map()
  for(const row of rows||[]){
    const nop=aliases.get(nopKey(row.nop)),code=normalizeComponent(row.component),level=severity(row.severity)
    if(!nop||!code||!level||(period&&String(row.occurred_at||'').slice(0,7)!==period))continue
    const id=`${nop}|${code}|${level}`
    if(!grouped.has(id))grouped.set(id,[])
    grouped.get(id).push({...row,nop,component:code,severity:level})
  }
  const summaries={}
  for(const nop of nopNames){
    const components={}
    for(const code of Object.keys(MTTR_TARGETS_BY_COMPONENT)){
      const targets=MTTR_TARGETS_BY_COMPONENT[code]
      const values=Object.fromEntries(Object.keys(targets).map(level=>[level,grouped.get(`${nop}|${code}|${level}`)||[]]))
      components[code]=buildMttrMetrics(values,targets)
    }
    const source_rows=Object.values(components).flat().reduce((sum,item)=>sum+Number(item.tickets||0),0)
    if(source_rows)summaries[nop]={nop,components,metrics:components.B_1,source:'KPIData B.1-B.3',source_rows,period}
  }
  return summaries
}
