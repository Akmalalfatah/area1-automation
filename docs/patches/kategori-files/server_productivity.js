import fs from 'node:fs/promises'
import path from 'node:path'
import {createHash,randomUUID} from 'node:crypto'
import {gunzipSync,gzipSync} from 'node:zlib'
import {Readable} from 'node:stream'
import ExcelJS from 'exceljs'
import {DATA_DIR,SERVER_DIR} from './config.js'
import {databaseEnabled,getPool} from './db.js'
import {addChartsToXlsx,barChartXml} from './xlsx-charts.js'

export const PRODUCTIVITY_REGIONS=['R01_Sumbagut','R02_Sumbagsel','R10_Sumbagteng']
const text=v=>String(v??'').trim()
const scalar=v=>v&&typeof v==='object'?('result' in v?v.result:'text' in v?v.text:'richText' in v?v.richText.map(x=>x.text).join(''):v):v
const key=v=>text(scalar(v)).toUpperCase().replace(/[^A-Z0-9]/g,'')
const present=v=>v!==undefined&&v!==null&&v!==''
const number=v=>present(v)&&Number.isFinite(Number(v))?Number(v):null
const fail=(message,status=422)=>Object.assign(new Error(message),{status})
export function productivityDate(value){
  value=scalar(value)
  if(!present(value))return null
  if(typeof value==='number')value=new Date(Date.UTC(1899,11,30)+value*86400000)
  if(value instanceof Date)return Number.isFinite(+value)?value.toISOString().slice(0,19):null
  let v=text(value).replace(/^'/,'').replace(/^(\d{2})[-/.](\d{2})[-/.](\d{4})/,'$3-$2-$1').replace(' ','T')
  if(!/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?)?$/.test(v))return null
  const date=new Date(v.length===10?v+'T00:00:00Z':v+'Z')
  return Number.isFinite(+date)&&date.toISOString().slice(0,10)===v.slice(0,10)?v:null
}
export const productivityPicId=(regional,pic)=>createHash('sha256').update(regional+'\0'+pic).digest('hex').slice(0,24)
// Jenis PIC dari nama: BPS001-…/MBP-… = MBP, TS001-…/TS-… = TS (nomor urut setelah BPS/TS boleh ada).
export function productivityNameRole(pic){const token=text(pic).toUpperCase().match(/(?:^|[^A-Z0-9])(BPS\d*|MBP|TS\d*)(?=$|[^A-Z0-9])/);return token?(token[1].startsWith('TS')?'TS':'MBP'):null}
export function productivityTicketRole(ticket){const token=text(ticket).toUpperCase().match(/^(BPS|TS)(?=[^A-Z]|$)/);return token?(token[1]==='TS'?'TS':'MBP'):'unmapped'}
const automaticRowRole=row=>productivityNameRole(row.pic)||productivityTicketRole(row.ticket_no)
export function productivityRow(raw,sourceRow){
  const pic=String(raw.PICTAKEOVERTICKET??''),regional=text(raw.REGIONAL),ticket=text(raw.TICKETNUMBERSWFM)
  if(!ticket||!pic.trim()||!PRODUCTIVITY_REGIONS.includes(regional))return null
  const start=number(raw.RHSTART),stop=number(raw.RHSTOP),rh=number(raw.RH)??(start!==null&&stop!==null?stop-start:null)
  return {source_row:sourceRow,pic_id:productivityPicId(regional,pic),pic:pic.trim(),pic_source:pic,regional,nop:text(raw.NOP).replace(/^NOP\s+/i,''),ticket_no:ticket,site_id:text(raw.SITEID),site_name:text(raw.SITENAME),status:text(raw.TICKETSWFMSTATUS),take_over_at:productivityDate(raw.TAKEOVERDATE),check_in_at:productivityDate(raw.CHECKINAT),rh_start:start,rh_stop:stop,rh_start_raw:present(raw.RHSTART)?String(raw.RHSTART):'',rh_stop_raw:present(raw.RHSTOP)?String(raw.RHSTOP):'',backup_recorded:present(raw.RHSTART),check_in_recorded:present(raw.CHECKINAT),rh_start_at:productivityDate(raw.RHSTARTTIME),rh_stop_at:productivityDate(raw.RHSTOPTIME),rh,anomaly:rh!==null&&(Math.abs(rh)>=1000||rh<0)}
}
export function buildProductivityDataset(rows,meta={}){
  const dates=[...new Set(rows.flatMap(r=>[r.take_over_at,r.check_in_at,r.rh_start_at].filter(Boolean).map(x=>x.slice(0,10))))].sort()
  const roster=new Map()
  for(const row of rows){let pic=roster.get(row.pic_id);if(!pic){pic={id:row.pic_id,pic:row.pic,pic_source:row.pic_source,regional:row.regional,nops:[],auto_roles:[]};roster.set(row.pic_id,pic)}if(row.nop&&!pic.nops.includes(row.nop))pic.nops.push(row.nop);const role=automaticRowRole(row);if(!pic.auto_roles.includes(role))pic.auto_roles.push(role)}
  return {version:1,...meta,rows,roster:[...roster.values()],dates,date_start:dates[0]||null,date_end:dates.at(-1)||null,row_count:rows.length}
}
// Streaming importer for the initial workbook. Runtime SWFM uploads reuse the
// existing workbook parse, so they never load/parse the same workbook twice.
export async function parseProductivityWorkbook(input,filename='Ticket SWFM.xlsx'){
  const reader=new ExcelJS.stream.xlsx.WorkbookReader(Buffer.isBuffer(input)?Readable.from(input):input,{entries:'emit',sharedStrings:'cache',styles:'cache',worksheets:'emit',hyperlinks:'ignore'})
  const rows=[];let found=false,sourceRows=0,missingPic=0
  for await(const sheet of reader){let columns=null
    for await(const row of sheet){
      if(!columns){if(row.number>25)break;const mapped={};row.eachCell((cell,i)=>{mapped[key(cell.value)]=i});if(['TICKETNUMBERSWFM','PICTAKEOVERTICKET','CHECKINAT','RHSTART','REGIONAL'].every(k=>mapped[k])){columns=mapped;found=true}continue}
      const raw={};for(const [k,i] of Object.entries(columns))raw[k]=scalar(row.getCell(i).value)
      if(!text(raw.TICKETNUMBERSWFM))continue
      sourceRows++;if(!text(raw.PICTAKEOVERTICKET))missingPic++
      const record=productivityRow(raw,row.number);if(record)rows.push(record)
    }
    if(found)break
  }
  if(!found||!rows.length)throw fail('Kolom Productivity SWFM tidak ditemukan atau tidak ada ticket dengan PIC.')
  return buildProductivityDataset(rows,{filename,source_rows:sourceRows,missing_pic:missingPic})
}

let bundledPromise,localQueue=Promise.resolve(),revision=0
const cache=new Map()
const dir=()=>path.join(DATA_DIR,'productivity')
async function bundled(){return bundledPromise??=fs.readFile(path.join(SERVER_DIR,'data','productivity-swfm-default.json.gz')).then(b=>{const data=JSON.parse(gunzipSync(b));return{...data,roster:buildProductivityDataset(data.rows).roster}}).catch(e=>{if(e.code==='ENOENT')return buildProductivityDataset([]);throw e})}
function periodsFor(dataset){return [...new Set(dataset.dates.map(x=>x.slice(0,7)))].sort()}
export async function saveProductivitySnapshot(dataset,filename,uploadDate,connection=null){
  if(!dataset?.rows?.length)return null
  const periods=periodsFor(dataset),stamp=new Date().toISOString()
  const store=async conn=>{
    for(const period of periods){
      const rows=dataset.rows.filter(r=>[r.take_over_at,r.check_in_at,r.rh_start_at].some(x=>x?.startsWith(period)))
      const meta={...dataset,rows:undefined,roster:undefined,filename,upload_date:uploadDate,updated_at:stamp,dates:dataset.dates.filter(d=>d.startsWith(period)),period,row_count:rows.length}
      if(conn){
        await conn.query('INSERT INTO productivity_swfm_snapshots(period,metadata) VALUES(?,?) ON DUPLICATE KEY UPDATE metadata=VALUES(metadata),updated_at=CURRENT_TIMESTAMP(3)',[period,JSON.stringify(meta)])
        await conn.query('DELETE FROM productivity_swfm_rows WHERE period=?',[period])
        for(let i=0;i<rows.length;i+=100)await conn.query('INSERT INTO productivity_swfm_rows(period,row_no,payload) VALUES ?',[rows.slice(i,i+100).map(r=>[period,r.source_row,JSON.stringify(r)])])
      }else{await fs.mkdir(dir(),{recursive:true});const target=path.join(dir(),period+'.json.gz'),tmp=target+'.'+randomUUID()+'.tmp';await fs.writeFile(tmp,gzipSync(JSON.stringify({...meta,rows,roster:dataset.roster})));await fs.rename(tmp,target);await atomicJson(path.join(dir(),period+'.meta.json'),meta)}
    }
    if(conn){for(const p of dataset.roster)await conn.query('INSERT INTO productivity_pic_roster(pic_id,profile,settings) VALUES(?,?,?) ON DUPLICATE KEY UPDATE profile=VALUES(profile)',[p.id,JSON.stringify(p),'{}'])}
    else {const previous=await readJson(path.join(dir(),'roster.json'),{});for(const p of dataset.roster)previous[p.id]=p;await atomicJson(path.join(dir(),'roster.json'),previous)}
  }
  if(connection)await store(connection)
  else if(databaseEnabled){const conn=await getPool().getConnection();try{await conn.beginTransaction();await store(conn);await conn.commit()}catch(e){await conn.rollback();throw e}finally{conn.release()}}
  else {const job=localQueue.catch(()=>{}).then(()=>store(null));localQueue=job;await job}
  revision++;cache.clear();return {periods,row_count:dataset.rows.length}
}
const parse=v=>typeof v==='string'?JSON.parse(v):v
async function readJson(file,fallback){try{return JSON.parse(await fs.readFile(file,'utf8'))}catch(e){if(e.code==='ENOENT')return fallback;throw fail('Data pengaturan Productivity tidak valid. Data tidak ditimpa.',500)}}
async function atomicJson(file,value){await fs.mkdir(path.dirname(file),{recursive:true});const tmp=file+'.'+randomUUID()+'.tmp';await fs.writeFile(tmp,JSON.stringify(value));await fs.rename(tmp,file)}
async function metadata(){
  if(databaseEnabled){const [records]=await getPool().query('SELECT period,metadata FROM productivity_swfm_snapshots ORDER BY period DESC');return records.map(r=>parse(r.metadata))}
  const names=await fs.readdir(dir()).catch(e=>{if(e.code==='ENOENT')return [];throw e})
  const records=await Promise.all(names.filter(n=>/^\d{4}-\d{2}\.meta\.json$/.test(n)).map(name=>readJson(path.join(dir(),name),null)))
  return records.sort((a,b)=>b.period.localeCompare(a.period))
}
async function periodDataset(period,allMeta,initial){
  const selected=allMeta.find(m=>m.period===period),token=period+'|'+(selected?.updated_at||'bundled')+'|'+revision
  let dataset=cache.get(token)
  if(!dataset){
    if(selected&&databaseEnabled){const [records]=await getPool().query('SELECT payload FROM productivity_swfm_rows WHERE period=? ORDER BY row_no',[period]);dataset={...selected,rows:records.map(r=>parse(r.payload)),source:'upload'}}
    else if(selected)dataset={...JSON.parse(gunzipSync(await fs.readFile(path.join(dir(),period+'.json.gz')))),source:'upload'}
    else dataset={...initial,rows:initial.rows.filter(r=>[r.take_over_at,r.check_in_at,r.rh_start_at].some(x=>x?.startsWith(period))),dates:initial.dates.filter(x=>x.startsWith(period)),source:'bundled'}
    for(const key of [...cache.keys()])if(key.startsWith(period+'|'))cache.delete(key)
    if(cache.size>6)cache.delete(cache.keys().next().value)
    cache.set(token,dataset)
  }
  return dataset
}
async function context(query={}){
  for(const key of ['date','date_from','date_to','role','nop','search','page','regional','pic_id','anomalies'])if(query[key]!==undefined&&typeof query[key]!=='string')throw fail('Filter Productivity tidak valid.')
  for(const key of ['date','date_from','date_to'])if(query[key]&&(!/^\d{4}-\d{2}-\d{2}$/.test(query[key])||productivityDate(query[key])===null))throw fail('Tanggal Productivity tidak valid.')
  if(query.role&&!['all','MBP','TS','unmapped'].includes(query.role))throw fail('Jenis PIC tidak valid.')
  const allMeta=await metadata(),initial=await bundled(),latest=allMeta[0],latestDate=latest?.date_end||initial.date_end||''
  // Rentang tanggal (Date From - Date To). Parameter lama `date` tetap didukung
  // sebagai rentang satu hari. Default: awal bulan data terbaru s.d. data terbaru.
  let date_to=query.date_to||query.date||'',date_from=query.date_from||query.date||''
  if(!date_to)date_to=date_from||latestDate
  if(!date_from)date_from=date_to?date_to.slice(0,8)+'01':''
  if(date_from&&date_to&&date_from>date_to)throw fail('Date From tidak boleh setelah Date To.')
  if(date_from&&date_to&&(Date.parse(date_to)-Date.parse(date_from))/86400000>92)throw fail('Rentang tanggal Productivity maksimal 93 hari.')
  const periods=[];if(date_from&&date_to){for(let cursor=date_from.slice(0,7);cursor<=date_to.slice(0,7);){periods.push(cursor);const [y,m]=cursor.split('-').map(Number);cursor=new Date(Date.UTC(y,m,1)).toISOString().slice(0,7)}}
  const parts=await Promise.all(periods.map(period=>periodDataset(period,allMeta,initial)))
  // Ticket lintas bulan bisa muncul di dua snapshot bulanan; hanya duplikat
  // antar-snapshot yang dibuang, baris dalam satu snapshot tetap utuh.
  const identity=row=>[row.pic_id,row.ticket_no,row.take_over_at,row.check_in_at,row.rh_start_at].join('|'),seenRows=new Set(),rows=[]
  for(const part of parts){const fresh=part.rows.filter(row=>!seenRows.has(identity(row)));fresh.forEach(row=>seenRows.add(identity(row)));rows.push(...fresh)}
  // PIC Total memakai seluruh isi file SWFM yang sama (semua bulan dari upload itu),
  // bukan hanya bulan pada rentang tanggal, agar sama dengan daftar PIC di file.
  const stamps=new Set(parts.map(part=>part.updated_at).filter(Boolean))
  const siblingParts=await Promise.all(allMeta.filter(m=>stamps.has(m.updated_at)&&!periods.includes(m.period)).map(m=>periodDataset(m.period,allMeta,initial)))
  const fileRoster=buildProductivityDataset([...parts,...siblingParts].flatMap(part=>part.rows)).roster
  const latestPart=[...parts].reverse().find(part=>part.source==='upload')||parts.at(-1)||{}
  const dataset={...latestPart,rows,dates:[...new Set(parts.flatMap(part=>part.dates||[]))].sort(),date_start:parts.map(part=>part.date_start).filter(Boolean).sort()[0]||null,date_end:parts.map(part=>part.date_end).filter(Boolean).sort().at(-1)||null,source:parts.some(part=>part.source==='upload')?'upload':'bundled'}
  const date=date_to,period=date_to.slice(0,7)
  let profiles={},settings={}
  if(databaseEnabled){const [records]=await getPool().query('SELECT pic_id,profile,settings FROM productivity_pic_roster');for(const r of records){profiles[r.pic_id]=parse(r.profile);settings[r.pic_id]=parse(r.settings)||{}}}
  else {profiles=await readJson(path.join(dir(),'roster.json'),{});settings=await readJson(path.join(dir(),'pic-settings.json'),{})}
  const roster=new Map(initial.roster.map(p=>[p.id,p]));for(const p of Object.values(profiles))roster.set(p.id,p)
  for(const r of dataset.rows){if(!roster.has(r.pic_id))roster.set(r.pic_id,{id:r.pic_id,pic:r.pic,pic_source:r.pic_source,regional:r.regional,nops:[r.nop]})}
  const rowsByPic=new Map();for(const row of dataset.rows){if(!rowsByPic.has(row.pic_id))rowsByPic.set(row.pic_id,[]);rowsByPic.get(row.pic_id).push(row)}
  const pics=[...roster.values()].map(p=>{const manual=settings[p.id]?.role,name=productivityNameRole(p.pic),rows=rowsByPic.get(p.id)||[];const roles=manual&&manual!=='auto'?[manual]:name?[name]:rows.length?[...new Set(rows.map(automaticRowRole))]:p.auto_roles?.length?p.auto_roles:initial.roster.find(x=>x.id===p.id)?.auto_roles||['unmapped'];return{...p,roles,role:roles.join(' / '),role_source:manual&&manual!=='auto'?'manual':name?'name':'ticket',active:settings[p.id]?.active!==false}})
  return {dataset,fileRoster,pics,rowsByPic,date,date_from,date_to,period,periods:[...new Set([...allMeta.map(x=>x.period),...periodsFor(initial)])].sort().reverse(),role:query.role||'all',nop:text(query.nop),search:text(query.search).toLowerCase(),clean:query.clean==='1'}
}
// Hitung aktivitas pada rentang [from, to]. Satu argumen tanggal = satu hari;
// tanpa tanggal = seluruh baris.
export const inProductivityRange=(value,from,to=from)=>!from||(!!value&&value.slice(0,10)>=from&&value.slice(0,10)<=to)
export function measureProductivity(rows,from,to=from,excludeAnomaly=false){
  const m={take_over:0,check_in:0,backup:0,rh:0,anomalies:0,closing:0},tickets=new Set()
  for(const r of rows){
    const take=inProductivityRange(r.take_over_at,from,to),visit=inProductivityRange(r.check_in_at,from,to),backup=inProductivityRange(r.rh_start_at,from,to)
    // Site ditangani = ticket/site yang punya minimal satu aktivitas pada rentang ini.
    if(take||(visit&&r.check_in_recorded)||(backup&&r.backup_recorded))tickets.add(r.ticket_no||r.site_id||r.source_row)
    if(take)m.take_over++
    if(visit&&r.check_in_recorded)m.check_in++
    if(backup&&r.backup_recorded)m.backup++
    if(backup&&r.rh!==null){if(r.anomaly)m.anomalies++;if(!r.anomaly||!excludeAnomaly)m.rh+=r.rh}
    if(take&&String(r.status).toUpperCase()==='CLOSED')m.closing++
  }
  m.sites=tickets.size
  m.rh=Math.round(m.rh*100)/100;m.backup_percent=m.check_in?Math.round(m.backup/m.check_in*10000)/100:null
  return m
}
// Kategori dari Site/Hari (target 3 site per hari, sama untuk MBP dan TS):
//   Site ditangani = ticket/site dengan minimal satu aktivitas (Take Over, Visit, atau Backup).
//   Site/Hari = Site ditangani ÷ jumlah hari yang ada datanya di rentang Date From–Date To
//               (hari tanpa data upload tidak ikut membagi) ÷ jumlah PIC aktif (baris agregat).
//   ≥5 Istimewa · ≥4 Sangat Baik · ≥3 Baik (target) · ≥2 Cukup · <2 Kurang.
export const PRODUCTIVITY_CATEGORIES=[[5,'Istimewa'],[4,'Sangat Baik'],[3,'Baik'],[2,'Cukup'],[0,'Kurang']]
export const CATEGORY_NAMES=PRODUCTIVITY_CATEGORIES.map(([,name])=>name)
// Sebaran kumulatif ke bawah: jumlah PIC dengan kategori tersebut atau lebih tinggi
// (Istimewa · ≥ Sangat Baik · ≥ Baik · ≥ Cukup · Semua PIC aktif).
export const CUMULATIVE_LABEL={Istimewa:'Istimewa','Sangat Baik':'≥ Sangat Baik',Baik:'≥ Baik',Cukup:'≥ Cukup',Kurang:'Semua PIC'}
export const cumulativeCounts=counts=>{let run=0;return Object.fromEntries(CATEGORY_NAMES.map(n=>[n,run+=counts?.[n]||0]))}
// Warna kategori (latar, teks), sama dengan skema kategori KPI di halaman lain situs ini.
export const CATEGORY_COLOR={Kurang:['B42720','FFFFFF'],Cukup:['E9C644','1E2B3C'],Baik:['497FB8','FFFFFF'],'Sangat Baik':['5EAD64','FFFFFF'],Istimewa:['1C8A73','FFFFFF']}
export const productivityCategory=perDay=>perDay===null||perDay===undefined?null:PRODUCTIVITY_CATEGORIES.find(([n])=>perDay>=n)[1]
const daysInRange=(from,to)=>Math.max(1,Math.round((Date.parse(to+'T00:00:00Z')-Date.parse(from+'T00:00:00Z'))/86400000)+1)
// Jumlah hari yang benar-benar ada datanya (tanggal aktivitas di file SWFM) pada rentang filter.
export const dataDays=(c,from=c.date_from,to=c.date_to)=>Math.max(1,(c.dataset.dates||[]).filter(d=>d>=from&&d<=to).length)
const round2=v=>Math.round(v*100)/100
// pics = jumlah PIC aktif untuk baris agregat (1 untuk baris PIC). counts = sebaran kategori PIC.
const withSites=(m,days,pics=1,counts=null)=>{
  const sites_per_day=pics?round2((m.sites||0)/Math.max(1,days)/pics):null
  return{...m,data_days:days,sites_per_day,category:pics?productivityCategory(sites_per_day):null,...(counts?{category_counts:counts,category_cumulative:cumulativeCounts(counts)}:{})}
}
const emptyCounts=()=>Object.fromEntries(CATEGORY_NAMES.map(n=>[n,0]))
// Sebaran kategori PIC aktif pada kelompok tertentu (regional/NOP).
const countCategories=(c,pics,days)=>{const out=emptyCounts();for(const p of pics){const x=metricsFor(c,p);out[productivityCategory(round2(x.sites/days))]++}return out}
// Jumlah PIC di file SWFM untuk regional/NOP/jenis yang dipilih, aktif atau tidak.
function totalPics(c,regional){
  const byId=c.picById||(c.picById=new Map(c.pics.map(p=>[p.id,p])))
  return c.fileRoster.filter(r=>{
    const p=byId.get(r.id);if(r.regional!==regional||(p&&!p.active))return false
    if(c.nop&&!r.nops.includes(c.nop))return false
    const roles=p&&p.role_source!=='ticket'?p.roles:r.auto_roles
    if(c.clean&&roles.includes('MBP')&&roles.includes('TS'))return false
    if(c.role!=='all'&&!roles.includes(c.role))return false
    return !c.search||[r.pic,r.regional,...r.nops].join(' ').toLowerCase().includes(c.search)
  }).length
}
// `clean=1` (dipakai Image Slide): PIC yang mengerjakan ticket MBP dan TS sekaligus dibuang
// sepenuhnya, bukan sekadar dicatat, agar tampilan slide bersih dari ambiguitas MBP/TS.
const filterPics=(c,region)=>c.pics.filter(p=>p.active&&(!region||p.regional===region)&&(c.role==='all'||p.roles.includes(c.role))&&(!c.clean||!(p.roles.includes('MBP')&&p.roles.includes('TS')))&&(!c.nop||p.nops.includes(c.nop))&&(!c.search||[p.pic,p.regional,...p.nops].join(' ').toLowerCase().includes(c.search)))
// PIC yang mengerjakan ticket MBP dan TS sekaligus (role otomatis tertebak dari nomor
// ticket, bukan dari nama). Mereka ikut dihitung di breakdown MBP maupun TS, sehingga
// jumlah tabel MBP+TS bisa lebih besar dari angka gabungan (All) yang menghitung orang unik.
const dualRolePics=(c,region)=>c.clean?0:c.pics.filter(p=>p.active&&(!region||p.regional===region)&&p.roles.includes('MBP')&&p.roles.includes('TS')&&(!c.nop||p.nops.includes(c.nop))&&(!c.search||[p.pic,p.regional,...p.nops].join(' ').toLowerCase().includes(c.search))).length
const matchingRow=(c,p,r)=>(!c.nop||r.nop===c.nop)&&(c.role==='all'||(p.role_source==='manual'?p.roles.includes(c.role):automaticRowRole(r)===c.role))
function metricsFor(c,p,nop=null){return measureProductivity((c.rowsByPic.get(p.id)||[]).filter(r=>matchingRow(c,p,r)&&(!nop||r.nop===nop)),c.date_from,c.date_to,c.clean)}
function responseMeta(c){const d=c.dataset;return{date:c.date,date_from:c.date_from,date_to:c.date_to,data_days:dataDays(c),data_available:(d.dates||[]).some(x=>x>=c.date_from&&x<=c.date_to),period:c.period,periods:c.periods,source:{filename:d.filename||null,upload_date:d.upload_date||null,date_start:d.date_start,date_end:d.date_end,kind:d.source},nops:[...new Set(c.pics.flatMap(p=>p.nops))].filter(Boolean).sort(),unmapped_pics:c.pics.filter(p=>p.active&&p.roles.includes('unmapped')).length,method:{daily:'Tanggal masing-masing aktivitas dalam rentang Date From - Date To',backup_percent:'Backup / Check-in × 100%',rh:'Nilai RH Excel pada tanggal RH Start Time'},role:c.role}}
export async function productivitySummary(query={}){
  const c=await context(query),regions=PRODUCTIVITY_REGIONS.map(regional=>{
    const pics=filterPics(c,regional),byId=new Map(pics.map(p=>[p.id,p])),rows=c.dataset.rows.filter(r=>byId.has(r.pic_id)&&matchingRow(c,byId.get(r.pic_id),r)),m=measureProductivity(rows,c.date_from,c.date_to,c.clean)
    const active=pics.filter(p=>{const x=metricsFor(c,p);return x.take_over||x.check_in||x.backup}),active_pics=active.length,days=dataDays(c)
    return withSites({regional,total_pics:Math.max(totalPics(c,regional),active_pics),active_pics,dual_role_pics:dualRolePics(c,regional),...m},days,active_pics,countCategories(c,active,days))
  })
  // Ratio of summed numerators/denominators; never average regional percentages.
  const total=regions.reduce((a,r)=>{for(const k of ['total_pics','active_pics','dual_role_pics','take_over','check_in','closing','backup','rh','anomalies','sites'])a[k]=(a[k]||0)+r[k];for(const n of CATEGORY_NAMES)a.counts[n]+=r.category_counts[n];return a},{counts:emptyCounts()})
  total.rh=Math.round(total.rh*100)/100;total.backup_percent=total.check_in?Math.round(total.backup/total.check_in*10000)/100:null
  const {counts,...totalMetrics}=total
  return{...responseMeta(c),regions,total:withSites(totalMetrics,dataDays(c),totalMetrics.active_pics,counts)}
}
function pagination(query,count){const page=Number(query.page||1);if(!Number.isSafeInteger(page)||page<1)throw fail('Halaman tidak valid.');return{page:Math.min(page,Math.max(1,Math.ceil(count/50))),page_size:50,total:count,total_pages:Math.max(1,Math.ceil(count/50))}}
// Ringkasan per NOP dalam satu regional: hanya baris ticket NOP tersebut.
function nopSummary(c,regional,nops){
  const saved=c.nop
  try{
    return nops.map(nop=>{
      c.nop=nop
      const pics=filterPics(c,regional),byId=new Map(pics.map(p=>[p.id,p])),rows=c.dataset.rows.filter(r=>byId.has(r.pic_id)&&matchingRow(c,byId.get(r.pic_id),r)),m=measureProductivity(rows,c.date_from,c.date_to,c.clean)
      const active=pics.filter(p=>{const x=metricsFor(c,p);return x.take_over||x.check_in||x.backup}),active_pics=active.length,days=dataDays(c)
      return withSites({regional,nop,total_pics:Math.max(totalPics(c,regional),active_pics),active_pics,dual_role_pics:dualRolePics(c,regional),...m},days,active_pics,countCategories(c,active,days))
    })
  }finally{c.nop=saved}
}
export async function productivityRegion(regional,query={}){
  if(!PRODUCTIVITY_REGIONS.includes(regional))throw fail('Regional tidak ditemukan.',404)
  const c=await context(query),nops=[...new Set(c.pics.filter(p=>p.regional===regional).flatMap(p=>p.nops))].filter(Boolean).sort()
  if(c.nop&&!nops.includes(c.nop))c.nop=''
  // Final Rank dihitung per kelompok NOP (sama seperti rank di file acuan, per blok NOP).
  const days=dataDays(c)
  const all=filterPics(c,regional).map(p=>({...p,...withSites(metricsFor(c,p),days)})).sort((a,b)=>b.sites-a.sites||(b.take_over+b.check_in+b.backup)-(a.take_over+a.check_in+a.backup)||a.pic.localeCompare(b.pic,'id'))
  const paging=pagination(query,all.length),summary=(await productivitySummary({...query,date:undefined,date_from:c.date_from,date_to:c.date_to,nop:c.nop})).regions.find(r=>r.regional===regional)
  return{...responseMeta(c),regional,nops,nop:c.nop,summary,nop_summary:nopSummary(c,regional,nops),pagination:paging,pics:all.slice((paging.page-1)*50,paging.page*50)}
}
export async function productivityTickets(query={}){
  const c=await context(query),pic=c.pics.find(p=>p.id===query.pic_id)
  if(!pic)throw fail('PIC tidak ditemukan.',404)
  const all=c.dataset.rows.filter(r=>r.pic_id===pic.id&&matchingRow(c,pic,r)&&[r.take_over_at,r.check_in_at,r.rh_start_at].some(x=>inProductivityRange(x,c.date_from,c.date_to))).filter(r=>query.anomalies!=='1'||r.anomaly)
  const paging=pagination(query,all.length)
  return{...responseMeta(c),pic,pagination:paging,tickets:all.slice((paging.page-1)*50,paging.page*50).map(r=>({...r,activities:{take_over:inProductivityRange(r.take_over_at,c.date_from,c.date_to),check_in:r.check_in_recorded&&inProductivityRange(r.check_in_at,c.date_from,c.date_to),backup:r.backup_recorded&&inProductivityRange(r.rh_start_at,c.date_from,c.date_to)},anomaly_reason:r.anomaly?r.rh<0?'RH negatif':'RH minimal 1.000':''}))}
}
export async function productivityRoster(query={}){
  const c=await context(query),regional=text(query.regional)
  const all=c.pics.filter(p=>(!regional||p.regional===regional)&&(!c.nop||p.nops.includes(c.nop))&&(!c.search||p.pic.toLowerCase().includes(c.search))).sort((a,b)=>a.pic.localeCompare(b.pic,'id')),paging=pagination(query,all.length)
  return{...responseMeta(c),pagination:paging,pics:all.slice((paging.page-1)*50,paging.page*50)}
}
export async function saveProductivityPics(body={}){
  const ids=body.ids;if(!Array.isArray(ids)||!ids.length||ids.length>200||ids.some(id=>typeof id!=='string'))throw fail('Pilih 1 sampai 200 PIC.')
  if(body.role!==undefined&&!['auto','MBP','TS','unmapped'].includes(body.role))throw fail('Jenis PIC tidak valid.')
  if(body.active!==undefined&&typeof body.active!=='boolean')throw fail('Status PIC tidak valid.')
  if(body.role===undefined&&body.active===undefined)throw fail('Tidak ada perubahan PIC.')
  const c=await context(),byId=new Map(c.pics.map(p=>[p.id,p]));if(ids.some(id=>!byId.has(id)))throw fail('PIC tidak ditemukan.',404)
  const patch={...(body.role!==undefined?{role:body.role}:{}),...(body.active!==undefined?{active:body.active}:{})}
  if(databaseEnabled){const conn=await getPool().getConnection();try{await conn.beginTransaction();for(const id of ids){await conn.query('INSERT IGNORE INTO productivity_pic_roster(pic_id,profile,settings) VALUES(?,?,?)',[id,JSON.stringify(byId.get(id)),'{}']);const [records]=await conn.query('SELECT settings FROM productivity_pic_roster WHERE pic_id=? FOR UPDATE',[id]);await conn.query('UPDATE productivity_pic_roster SET settings=? WHERE pic_id=?',[JSON.stringify({...parse(records[0].settings),...patch}),id])}await conn.commit()}catch(e){await conn.rollback();throw e}finally{conn.release()}}
  else {const job=localQueue.catch(()=>{}).then(async()=>{const all=await readJson(path.join(dir(),'pic-settings.json'),{});for(const id of ids)all[id]={...all[id],...patch};await atomicJson(path.join(dir(),'pic-settings.json'),all)});localQueue=job;await job}
  return{updated:ids.length}
}

// Data hierarki Regional > NOP > PIC untuk export Excel/image.
export async function productivityHierarchy(query={}){
  const c=await context(query),regionalFilter=text(query.regional),nopFilter=text(query.nop)
  if(regionalFilter&&!PRODUCTIVITY_REGIONS.includes(regionalFilter))throw fail('Regional tidak ditemukan.',404)
  const regionsList=regionalFilter?[regionalFilter]:PRODUCTIVITY_REGIONS
  const summary=await productivitySummary({...query,nop:'',date:undefined,date_from:c.date_from,date_to:c.date_to})
  const regions=summary.regions.filter(r=>regionsList.includes(r.regional)),nops=[],pics=[]
  const activity=x=>x.take_over+x.check_in+x.backup
  for(const regional of regionsList){
    const names=[...new Set(c.pics.filter(p=>p.regional===regional).flatMap(p=>p.nops))].filter(Boolean).sort().filter(nop=>!nopFilter||nop===nopFilter)
    nops.push(...nopSummary(c,regional,names))
    for(const nop of names){
      c.nop=nop
      const nopPics=filterPics(c,regional).map(p=>({regional,nop,pic:p.pic,role:p.role,...withSites(metricsFor(c,p,nop),dataDays(c))}))
      pics.push(...nopPics.sort((a,b)=>b.sites-a.sites||activity(b)-activity(a)||a.pic.localeCompare(b.pic,'id')))
    }
    c.nop=''
  }
  return{...responseMeta(c),regional:regionalFilter,nop:nopFilter,regions,nops,pics}
}
export async function productivityWorkbook(query={}){
  // Sheet 1 ringkasan regional, sheet 2 perbandingan MBP vs TS per regional
  // (tabel MBP di atas, TS langsung di bawah tanpa baris kosong), lalu detail
  // NOP dan PIC di sheet berikutnya.
  const [data,mbp,ts]=await Promise.all([productivityHierarchy(query),productivityHierarchy({...query,role:'MBP'}),productivityHierarchy({...query,role:'TS'})])
  const book=new ExcelJS.Workbook();book.creator='A1 Operations Command Center'
  const light='FFE8EEF6'
  // Tanpa desain: tidak ada judul, border, atau ukuran font khusus; hanya warna isi sel.
  const newSheet=(name,_title,widths)=>{const sheet=book.addWorksheet(name);sheet.columns=widths.map(width=>({width}));return sheet}
  const numFmt=header=>header==='Backup %'?'0.0%':header==='Site/Hari'?'0.00':'#,##0'
  const paint=(cell,bg,color)=>{cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:bg}};if(color)cell.font={color:{argb:color}}}
  const band=(sheet,label,width,color)=>{const row=sheet.addRow([label]);for(let col=1;col<=width;col++)paint(row.getCell(col),color,'FFFFFFFF')}
  // Palet per jenis PIC: MBP biru, TS oranye; tabel umum memakai navy.
  const PALETTE={base:{band:'FF17365D',head:'FF29496C',zebra:light,total:'FFD9E2EE'},MBP:{band:'FF1F5FA8',head:'FF2F7BD0',zebra:'FFE3EFFC',total:'FFC4DCF5'},TS:{band:'FFC2410C',head:'FFE8743B',zebra:'FFFDEBDD',total:'FFF9CFAF'}}
  // Site/Hari tebal; Kategori diberi warna sesuai kategorinya; kolom sebaran kategori berwarna
  // pudar sesuai kategorinya bila jumlahnya > 0.
  const CUM_CATEGORY=Object.fromEntries(CATEGORY_NAMES.map(n=>[CUMULATIVE_LABEL[n],n]))
  const highlight=(cell,header,value)=>{if(header==='Site/Hari')cell.font={...cell.font,bold:true};else if(header==='Kategori'){const c=CATEGORY_COLOR[value];if(c)paint(cell,'FF'+c[0],'FF'+c[1]);cell.font={...cell.font,bold:true}}else if(CUM_CATEGORY[header]&&value>0){const c=CATEGORY_COLOR[CUM_CATEGORY[header]];paint(cell,'FF'+c[0],'FF'+c[1]);cell.font={...cell.font,bold:true}}}
  // marks[i] = true: baris PIC yang muncul di MBP dan TS sekaligus, diberi latar kuning.
  const DUAL_FILL='FFFFF2CC'
  const table=(sheet,headers,rows,numberFrom,{total=null,palette=PALETTE.base,marks=[]}={})=>{
    const head=sheet.addRow(headers);for(let col=1;col<=headers.length;col++)paint(head.getCell(col),palette.head,'FFFFFFFF')
    const all=total?[...rows,total]:rows
    all.forEach((values,index)=>{const isTotal=total&&index===rows.length,row=sheet.addRow(values);for(let col=1;col<=headers.length;col++){const cell=row.getCell(col);if(isTotal)paint(cell,palette.total);else if(marks[index])paint(cell,DUAL_FILL);else if(index%2)paint(cell,palette.zebra);if(col>=numberFrom)cell.numFmt=numFmt(headers[col-1]);highlight(cell,headers[col-1],values[col-1])}})
    if(!rows.length)sheet.addRow(['Tidak ada data pada filter ini.'])
  }
  const pct=r=>r.backup_percent===null||r.backup_percent===undefined?null:r.backup_percent/100
  const metricHeaders=['Total PIC','PIC Beraktivitas','Take Over Ticket','Visit','Backup','Backup %','Running Hours']
  const metricValues=r=>[r.total_pics,r.active_pics,r.take_over,r.check_in,r.backup,pct(r),r.rh]
  const sum=(rows,key)=>rows.reduce((total,r)=>total+(Number(r[key])||0),0)
  // Backup % = Backup ÷ Visit (check-in), sama dengan baris regional/NOP dan website.
  // Baris TOTAL: jumlahkan angka; Site/Hari = total site ÷ hari data ÷ PIC aktif. Untuk tabel PIC,
  // sebaran kategori dihitung dari kategori tiap baris PIC yang beraktivitas.
  const days=data.data_days||1
  const totals=rows=>{const visit=sum(rows,'check_in'),backup=sum(rows,'backup'),isPic=rows.length&&!rows[0].category_counts,activeRows=isPic?rows.filter(r=>r.take_over||r.check_in||r.backup):rows,active_pics=isPic?activeRows.length:sum(rows,'active_pics')
    const counts=Object.fromEntries(CATEGORY_NAMES.map(n=>[n,isPic?activeRows.filter(r=>r.category===n).length:rows.reduce((a,r)=>a+(r.category_counts?.[n]||0),0)]))
    const base={total_pics:sum(rows,'total_pics'),active_pics,take_over:sum(rows,'take_over'),check_in:visit,closing:sum(rows,'closing'),backup,backup_percent:visit?backup/visit*100:null,rh:sum(rows,'rh'),anomalies:sum(rows,'anomalies'),sites:sum(rows,'sites')}
    return{...base,data_days:days,sites_per_day:active_pics?Math.round(base.sites/days/active_pics*100)/100:null,category:null,category_counts:counts}}

  // Sheet 1 "Ringkasan Regional": dua section, MBP (kiri, biru) dan TS (kanan, oranye) berdampingan.
  //  1) MBP vs TS per regional.  2) MBP vs TS per NOP.
  const CHART_ROWS=44
  const summary=newSheet('Ringkasan Regional','',[20,20,...Array(20).fill(15)])
  // Kolom MBP: Take Over, Visit, Backup, Backup %; TS: Take Over, Visit (TS tidak punya tugas
  // backup). Lalu Site Ditangani, Site/Hari, dan sebaran kategori PIC (tabel regional/NOP)
  // atau Kategori (tabel PIC).
  const scoreHeadersFor=(role,pic=false)=>['Take Over Ticket','Visit',...(role==='TS'?[]:['Backup','Backup %']),'Site Ditangani','Site/Hari',...(pic?['Kategori']:CATEGORY_NAMES.map(n=>CUMULATIVE_LABEL[n]))]
  const scoreValuesFor=(role,pic=false)=>r=>[r.take_over,r.check_in,...(role==='TS'?[]:[r.backup,pct(r)]),r.sites,r.sites_per_day,...(pic?[r.category??null]:Object.values(cumulativeCounts(r.category_counts)))]
  const sideHeadersFor=scoreHeadersFor
  const sideValuesFor=role=>r=>r?scoreValuesFor(role)(r):sideHeadersFor(role).map(()=>null)
  const sideBySide=(title,keyHeaders,keyOf,rowsOf)=>{
    const k=keyHeaders.length,hMbp=sideHeadersFor('MBP'),hTs=sideHeadersFor('TS'),nMbp=hMbp.length,nTs=hTs.length,w=k+nMbp+nTs
    // Judul: merge selebar tabel, tebal, rata tengah, tanpa warna.
    const titleRow=summary.addRow([title]);summary.mergeCells(titleRow.number,1,titleRow.number,w)
    titleRow.getCell(1).font={bold:true};titleRow.getCell(1).alignment={horizontal:'center'}
    const center={horizontal:'center',vertical:'middle'}
    const labels=summary.addRow([...keyHeaders,'MBP',...Array(nMbp-1).fill(''),'TS',...Array(nTs-1).fill('')])
    const head=summary.addRow([...keyHeaders,...hMbp,...hTs])
    // Kolom kunci (Regional/NOP) di-merge dua baris; label MBP dan TS di-merge selebar kolomnya.
    const keyColors=['FF17365D','FF29496C']
    for(let col=1;col<=k;col++){paint(labels.getCell(col),keyColors[col-1],'FFFFFFFF');summary.mergeCells(labels.number,col,head.number,col);labels.getCell(col).alignment=center}
    for(const [start,kind,n] of [[k+1,'MBP',nMbp],[k+nMbp+1,'TS',nTs]]){for(let col=start;col<start+n;col++){paint(labels.getCell(col),PALETTE[kind].band,'FFFFFFFF');paint(head.getCell(col),PALETTE[kind].head,'FFFFFFFF');head.getCell(col).alignment=center}summary.mergeCells(labels.number,start,labels.number,start+n-1);labels.getCell(start).alignment=center}
    const mbpRows=rowsOf(mbp),tsRows=rowsOf(ts),keys=[]
    for(const r of [...data[keyHeaders.length>1?'nops':'regions']])keys.push(keyOf(r))
    for(const r of [...mbpRows,...tsRows])if(!keys.some(x=>x.join('|')===keyOf(r).join('|')))keys.push(keyOf(r))
    const find=(rows,key)=>rows.find(r=>keyOf(r).join('|')===key.join('|'))
    const sideValuesMbp=sideValuesFor('MBP'),sideValuesTs=sideValuesFor('TS')
    const lines=keys.map(key=>[...key,...sideValuesMbp(find(mbpRows,key)),...sideValuesTs(find(tsRows,key))])
    lines.push(['TOTAL',...Array(k-1).fill(''),...sideValuesMbp(mbpRows.length?totals(mbpRows):null),...sideValuesTs(tsRows.length?totals(tsRows):null)])
    const first=summary.rowCount+1
    lines.forEach((values,index)=>{const isTotal=index===lines.length-1,row=summary.addRow(values);for(let col=1;col<=w;col++){const cell=row.getCell(col),kind=col<=k?'base':col<=k+nMbp?'MBP':'TS',heads=col<=k?null:col<=k+nMbp?hMbp:hTs,hi=col<=k?-1:col<=k+nMbp?col-k-1:col-k-nMbp-1;if(isTotal){paint(cell,PALETTE[kind].total);cell.font={bold:true}}else if(index%2)paint(cell,PALETTE[kind].zebra);cell.alignment=center;if(heads){cell.numFmt=numFmt(heads[hi]);highlight(cell,heads[hi],values[col-1])}}})
    // Regional ditulis sekali per kelompok NOP (merge vertikal, tebal); TOTAL merge selebar kolom kunci.
    for(let r=first;r<first+lines.length-1;){let end=r;while(end+1<first+lines.length-1&&summary.getCell(end+1,1).value===summary.getCell(r,1).value)end++;const cell=summary.getCell(r,1);cell.font={bold:true};if(k>1){for(let x=r;x<=end;x++)summary.getCell(x,1).fill={type:'pattern',pattern:'none'};if(end>r)summary.mergeCells(r,1,end,1)}cell.alignment=center;r=end+1}
    const totalRow=first+lines.length-1;if(k>1)summary.mergeCells(totalRow,1,totalRow,k);summary.getCell(totalRow,1).alignment=center
  }
  // Baris 1–44 dikosongkan untuk 2 infografis berdampingan; tabel dimulai sesudahnya.
  for(let i=0;i<CHART_ROWS;i++)summary.addRow([])
  sideBySide('MBP vs TS PER REGIONAL',['Regional'],r=>[r.regional],set=>set.regions)
  summary.addRow([])
  sideBySide('MBP vs TS PER NOP',['Regional','NOP'],r=>[r.regional,r.nop],set=>set.nops)


  // Sheet "Data Infografis": tabel sumber untuk 4 grafik asli Excel di atas Ringkasan Regional.
  // Grafik ditambahkan oleh productivityWorkbookBuffer (ExcelJS tidak bisa menulis chart).
  const INFO='Data Infografis'
  const info=newSheet(INFO,'',[22,22,14,14,14,14]),charts=[]
  // Satu tabel sumber + grafik per level: Site/Hari MBP biru vs TS oranye, angka di batang.
  const scoreOf=r=>r?.sites_per_day||0
  const scoreChart=({heading,title,rows,keyed,direction,reverse})=>{
    if(!rows.length)return
    if(info.rowCount)info.addRow([])
    info.addRow([heading]).getCell(1).font={bold:true}
    const head=info.addRow(['Regional','NOP','Site/Hari MBP','Site/Hari TS']);for(let col=1;col<=4;col++){paint(head.getCell(col),col<=2?'FF17365D':col===3?PALETTE.MBP.head:PALETTE.TS.head,'FFFFFFFF');head.getCell(col).alignment={horizontal:'center'}}
    const first=info.rowCount+1,groups=rows.map((r,i)=>keyed?(i&&rows[i-1].regional===r.regional?'':r.regional.replace('_',' ')):r.regional.replace('_',' '))
    rows.forEach((r,i)=>{const row=info.addRow([groups[i]||null,keyed?r.nop:'',scoreOf(r.m),scoreOf(r.t)]);for(const col of [3,4])row.getCell(col).numFmt='0.00';for(let col=3;col<=4;col++)row.getCell(col).alignment={horizontal:'center'}})
    const max=Math.max(...rows.flatMap(r=>[scoreOf(r.m),scoreOf(r.t)]),0.0001)
    const labelled=key=>rows.map(r=>{const v=scoreOf(r[key]),short=v<max*0.3;return{label:v.toLocaleString('id-ID',{minimumFractionDigits:2,maximumFractionDigits:2}),labelPos:short?'outEnd':'inEnd',labelColor:short?'1E2B3C':'FFFFFF'}})
    const series=(name,col,key,color)=>({name,nameCell:{col,row:head.number},col,values:rows.map(r=>scoreOf(r[key])),color,points:labelled(key)})
    const categories=keyed?{groupCol:'A',col:'B',from:first,to:first+rows.length-1,values:rows.map(r=>r.nop),groups}:{col:'A',from:first,to:first+rows.length-1,values:groups}
    charts.push({spec:{title,sheet:INFO,direction,reverse,legend:true,format:'0.00',categories,series:[series('MBP','C','m',PALETTE.MBP.head.slice(2)),series('TS','D','t',PALETTE.TS.head.slice(2))]}})
  }
  const findIn=(list,r,keyed)=>list.find(x=>x.regional===r.regional&&(!keyed||x.nop===r.nop))
  scoreChart({heading:'SITE/HARI PER REGIONAL · MBP vs TS',title:'Site/Hari per PIC · Regional · MBP vs TS (target 3)',direction:'col',rows:data.regions.map(r=>({regional:r.regional,m:findIn(mbp.regions,r),t:findIn(ts.regions,r)}))})
  // Per NOP: dikelompokkan per regional, diurutkan dari Site/Hari MBP tertinggi.
  scoreChart({heading:'SITE/HARI PER NOP · MBP vs TS · SEMUA REGIONAL',title:'Site/Hari per PIC · NOP · MBP vs TS (tertinggi di atas tiap regional)',direction:'bar',reverse:true,keyed:true,
    rows:data.regions.flatMap(g=>data.nops.filter(r=>r.regional===g.regional).map(r=>({regional:r.regional,nop:r.nop,m:findIn(mbp.nops,r,true),t:findIn(ts.nops,r,true)})).sort((x,y)=>scoreOf(y.m)-scoreOf(x.m)||x.nop.localeCompare(y.nop)))})

  // Sheet berikutnya: satu sheet per NOP, PIC MBP di atas dan PIC TS langsung di bawah.
  // TS tidak punya tugas backup, jadi Backup, Backup %, dan Running Hours dihilangkan khusus untuk TS.
  const isDual=r=>String(r.role||'').split(' / ').includes('MBP')&&String(r.role||'').split(' / ').includes('TS')
  const picHeadersFor=role=>['PIC',...scoreHeadersFor(role,true)]
  const picValuesFor=role=>r=>[r.pic,...scoreValuesFor(role,true)(r)]
  const used=new Set(['Ringkasan Regional'])
  for(const nopRow of data.nops){
    let name=String(nopRow.nop).replace(/[\\/?*[\]:]/g,' ').slice(0,31).trim()||'NOP'
    for(let i=2;used.has(name);i++)name=`${String(nopRow.nop).slice(0,27)} (${i})`
    used.add(name)
    const sheet=newSheet(name,'',[34,...Array(11).fill(14)])
    for(const [label,set] of [['MBP',mbp],['TS',ts]]){
      if(label==='TS')sheet.addRow([])
      const rows=set.pics.filter(r=>r.regional===nopRow.regional&&r.nop===nopRow.nop),picHeaders=picHeadersFor(label),picValues=picValuesFor(label)
      band(sheet,`${label} · ${nopRow.nop}`,picHeaders.length,PALETTE[label].band)
      table(sheet,picHeaders,rows.map(picValues),2,{palette:PALETTE[label],marks:rows.map(isDual),total:rows.length?['TOTAL',...picValues(totals(rows)).slice(1)]:null})
    }
    if(data.pics.some(r=>r.regional===nopRow.regional&&r.nop===nopRow.nop&&isDual(r))){sheet.addRow([]);const note=sheet.addRow(['Baris kuning: PIC mengerjakan ticket MBP dan TS sekaligus, jadi muncul di tabel MBP maupun TS. Nama PIC tidak memuat BPS/TS, sehingga jenisnya ditebak dari nomor ticket.']);note.getCell(1).font={italic:true,color:{argb:'FF7A5D12'}}}
  }
  // Posisi grafik di Ringkasan Regional: berdampingan di atas tabel.
  charts.forEach((chart,i)=>{const col=i%2?8:0,row=Math.floor(i/2)*CHART_ROWS;chart.from={col,row};chart.to={col:i%2?16:8,row:row+CHART_ROWS-1}})
  return{book,charts,filename:`Productivity-PIC_${data.date_from}_${data.date_to}.xlsx`}
}

// File xlsx final: workbook ExcelJS + grafik asli Excel di atas sheet Ringkasan Regional.
export async function productivityWorkbookBuffer(query={}){
  const {book,charts,filename}=await productivityWorkbook(query),buffer=await book.xlsx.writeBuffer()
  return{filename,buffer:addChartsToXlsx(buffer,'Ringkasan Regional',charts.map(c=>({from:c.from,to:c.to,xml:barChartXml(c.spec)})))}
}
