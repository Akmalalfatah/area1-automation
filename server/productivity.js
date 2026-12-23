import fs from 'node:fs/promises'
import path from 'node:path'
import {createHash,randomUUID} from 'node:crypto'
import {gunzipSync,gzipSync} from 'node:zlib'
import {Readable} from 'node:stream'
import ExcelJS from 'exceljs'
import {DATA_DIR,SERVER_DIR} from './config.js'
import {databaseEnabled,getPool} from './db.js'
import {addChartsToXlsx,barChartXml} from './xlsx-charts.js'

// Urutan tampilan wajib: R01, R10, R02 (tabel, grafik, Excel, slide).
export const PRODUCTIVITY_REGIONS=['R01_Sumbagut','R10_Sumbagteng','R02_Sumbagsel']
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
// Jenis kerusakan dari kolom Summary SWFM (teks sebelum "@TO ..."). Urutan aturan penting:
// VSWR dicek sebelum Hardware umum.
export const DAMAGE_TYPES=[
  ['VSWR',/VSWR/i],
  ['Site/Cell Down',/SITE DOWN|CELL DOWN|CELL UNAVAILABLE|NE DOWN|NE IS DISCONNECTED|HEARTBEAT|NO TRAFFIC|SLEEPING CELL/i],
  ['Enva (Lingkungan)',/^ENVA|DOOR OPEN/i],
  ['Konfigurasi & Lisensi',/CONFIGURATION|LICENSE/i],
  ['Clock & Transmisi',/CLOCK|TRANSPORT|CPRI|OPTICAL|TNL|PACKET LOSS|LINK DOWN|\d+X\d+G/i],
  ['Hardware',/HARDWARE|RTWP|RSSI|BOARD FAULT|POWER PROBLEM/i],
  ['Pencurian & Vandalisme',/STOLEN|VANDALISM|THEFT|HILANG|CURI/i],
  ['Kualitas & Interferensi',/INTERFERENCE|BLER|QUALITY|DEGRADED/i]
]
export const DAMAGE_OTHER='Lainnya',DAMAGE_UNKNOWN='Tanpa Summary'
export const DAMAGE_NAMES=[...DAMAGE_TYPES.map(([n])=>n),DAMAGE_OTHER,DAMAGE_UNKNOWN]
export function classifyDamage(summary){const t=text(summary).split('@')[0];if(!t)return DAMAGE_UNKNOWN;return(DAMAGE_TYPES.find(([,re])=>re.test(t))||[DAMAGE_OTHER])[0]}
export const damageOf=row=>row.damage||classifyDamage(row.summary)
const automaticRowRole=row=>productivityNameRole(row.pic)||productivityTicketRole(row.ticket_no)
export function productivityRow(raw,sourceRow){
  const pic=String(raw.PICTAKEOVERTICKET??''),regional=text(raw.REGIONAL),ticket=text(raw.TICKETNUMBERSWFM)
  if(!ticket||!pic.trim()||!PRODUCTIVITY_REGIONS.includes(regional))return null
  const start=number(raw.RHSTART),stop=number(raw.RHSTOP),rh=number(raw.RH)??(start!==null&&stop!==null?stop-start:null)
  return {source_row:sourceRow,pic_id:productivityPicId(regional,pic),pic:pic.trim(),pic_source:pic,regional,nop:text(raw.NOP).replace(/^NOP\s+/i,''),ticket_no:ticket,site_id:text(raw.SITEID),site_name:text(raw.SITENAME),status:text(raw.TICKETSWFMSTATUS),take_over_at:productivityDate(raw.TAKEOVERDATE),check_in_at:productivityDate(raw.CHECKINAT),rh_start:start,rh_stop:stop,rh_start_raw:present(raw.RHSTART)?String(raw.RHSTART):'',rh_stop_raw:present(raw.RHSTOP)?String(raw.RHSTOP):'',backup_recorded:present(raw.RHSTART),check_in_recorded:present(raw.CHECKINAT),rh_start_at:productivityDate(raw.RHSTARTTIME),summary:text(raw.SUMMARY).split('@')[0].replace(/\s+/g,' ').trim().slice(0,160),damage:classifyDamage(raw.SUMMARY),occurred_at:productivityDate(raw.OCCUREDTIME??raw.OCCURREDTIME),cleared_at:productivityDate(raw.CLEAREDTIME),rh_stop_at:productivityDate(raw.RHSTOPTIME),rh,anomaly:rh!==null&&(Math.abs(rh)>=1000||rh<0)}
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
  // Filter jenis kerusakan (dari Summary); allRows tetap utuh untuk hitungan per jenis.
  // damage=VSWR atau beberapa jenis dipisah koma (VSWR,Hardware); kosong = semua jenis.
  const damages=[...new Set(text(query.damage).split(',').map(text).filter(x=>DAMAGE_NAMES.includes(x)))],damage=damages.join(','),pick=new Set(damages)
  const dataset={...latestPart,rows:damages.length?rows.filter(r=>pick.has(damageOf(r))):rows,dates:[...new Set(parts.flatMap(part=>part.dates||[]))].sort(),date_start:parts.map(part=>part.date_start).filter(Boolean).sort()[0]||null,date_end:parts.map(part=>part.date_end).filter(Boolean).sort().at(-1)||null,source:parts.some(part=>part.source==='upload')?'upload':'bundled'}
  const date=date_to,period=date_to.slice(0,7)
  let profiles={},settings={}
  if(databaseEnabled){const [records]=await getPool().query('SELECT pic_id,profile,settings FROM productivity_pic_roster');for(const r of records){profiles[r.pic_id]=parse(r.profile);settings[r.pic_id]=parse(r.settings)||{}}}
  else {profiles=await readJson(path.join(dir(),'roster.json'),{});settings=await readJson(path.join(dir(),'pic-settings.json'),{})}
  const roster=new Map(initial.roster.map(p=>[p.id,p]));for(const p of Object.values(profiles))roster.set(p.id,p)
  for(const r of dataset.rows){if(!roster.has(r.pic_id))roster.set(r.pic_id,{id:r.pic_id,pic:r.pic,pic_source:r.pic_source,regional:r.regional,nops:[r.nop]})}
  const rowsByPic=new Map();for(const row of dataset.rows){if(!rowsByPic.has(row.pic_id))rowsByPic.set(row.pic_id,[]);rowsByPic.get(row.pic_id).push(row)}
  const pics=[...roster.values()].map(p=>{const manual=settings[p.id]?.role,name=productivityNameRole(p.pic),rows=rowsByPic.get(p.id)||[];const roles=manual&&manual!=='auto'?[manual]:name?[name]:rows.length?[...new Set(rows.map(automaticRowRole))]:p.auto_roles?.length?p.auto_roles:initial.roster.find(x=>x.id===p.id)?.auto_roles||['unmapped'];return{...p,roles,role:roles.join(' / '),role_source:manual&&manual!=='auto'?'manual':name?'name':'ticket',active:settings[p.id]?.active!==false}})
  return {dataset,fileRoster,pics,rowsByPic,date,date_from,date_to,period,periods:[...new Set([...allMeta.map(x=>x.period),...periodsFor(initial)])].sort().reverse(),role:query.role||'all',damage,allRows:rows,available_dates:[...new Set([...allMeta.flatMap(m=>m.dates||[]),...(initial.dates||[]).filter(d=>!allMeta.some(m=>d.startsWith(m.period)))])].sort(),nop:text(query.nop),search:text(query.search).toLowerCase(),clean:query.clean==='1'}
}
// Hitung aktivitas pada rentang [from, to]. Satu argumen tanggal = satu hari;
// tanpa tanggal = seluruh baris.
// Visit Rate = Visit ÷ Take Over; Median TTR dari daftar TTR (disimpan tak-terlihat agar bisa digabung).
const median=list=>{if(!list.length)return null;const v=[...list].sort((a,b)=>a-b),i=v.length>>1;return v.length%2?v[i]:(v[i-1]+v[i])/2}
// Kunci Symbol: ikut tersalin oleh {...m} tetapi tidak ikut ke JSON.
const TTR=Symbol('ttr')
function withTtr(m,ttr){m[TTR]=ttr;m.median_ttr=ttr.length?Math.round(median(ttr)*10)/10:null;m.ttr_tickets=ttr.length;m.visit_rate=m.take_over?Math.round(m.check_in/m.take_over*1000)/10:null;return m}
export const inProductivityRange=(value,from,to=from)=>!from||(!!value&&value.slice(0,10)>=from&&value.slice(0,10)<=to)
export function measureProductivity(rows,from,to=from,excludeAnomaly=false){
  const m={take_over:0,check_in:0,backup:0,rh:0,anomalies:0,closing:0},ttr=[],seen=new Set()
  for(const r of rows){
    const take=inProductivityRange(r.take_over_at,from,to),visit=inProductivityRange(r.check_in_at,from,to),backup=inProductivityRange(r.rh_start_at,from,to)
    if(take)m.take_over++
    if(visit&&r.check_in_recorded)m.check_in++
    if(backup&&r.backup_recorded)m.backup++
    if(backup&&r.rh!==null){if(r.anomaly)m.anomalies++;if(!r.anomaly||!excludeAnomaly)m.rh+=r.rh}
    if(take&&String(r.status).toUpperCase()==='CLOSED')m.closing++
    // TTR ticket = Cleared Time − Occured Time (jam), satu kali per ticket yang di-take over.
    if(take&&r.occurred_at&&r.cleared_at&&!seen.has(r.ticket_no)){seen.add(r.ticket_no);const h=(Date.parse(r.cleared_at+'Z')-Date.parse(r.occurred_at+'Z'))/36e5;if(h>=0&&h<24*90)ttr.push(h)}
  }
  withTtr(m,ttr)
  m.rh=Math.round(m.rh*100)/100;m.backup_percent=m.check_in?Math.round(m.backup/m.check_in*10000)/100:null
  return m
}
// Score & Target (bobot tetap, tidak bisa diatur):
//   Score   = Take Over×1 + Visit×2 + Backup×3 (TS tidak punya backup).
//   Target  = akumulasi bobot (MBP 1+2+3 = 6, TS 1+2 = 3) × target site/hari (MBP 3, TS 2)
//             × jumlah hari Date From–Date To × jumlah PIC aktif (untuk baris agregat).
//   Pencapaian = Score ÷ Target.
export const PRODUCTIVITY_WEIGHT={take_over:1,check_in:2,backup:3}
export const PRODUCTIVITY_WEIGHT_TOTAL={MBP:6,TS:3}
export const PRODUCTIVITY_SITE_TARGET={MBP:3,TS:2}
const daysInRange=(from,to)=>Math.max(1,Math.round((Date.parse(to+'T00:00:00Z')-Date.parse(from+'T00:00:00Z'))/86400000)+1)
// Target site/hari satu PIC: ikut filter jenis; pada "Semua PIC" ikut jenis PIC itu sendiri.
const roleOf=(c,p)=>c.role==='TS'||c.role==='MBP'?c.role:(p.roles||[]).includes('MBP')||!(p.roles||[]).includes('TS')?'MBP':'TS'
// Poin target per hari satu PIC = akumulasi bobot × target site/hari (MBP 6×3 = 18, TS 3×2 = 6).
const rateOf=(c,p)=>{const r=roleOf(c,p);return PRODUCTIVITY_WEIGHT_TOTAL[r]*PRODUCTIVITY_SITE_TARGET[r]}
const weightOf=(c,p)=>PRODUCTIVITY_WEIGHT_TOTAL[roleOf(c,p)]
// Kategori dari site per hari yang dicapai: Score ÷ (akumulasi bobot × jumlah hari).
// Batas skor kategori n = akumulasi bobot × n site/hari × jumlah hari Date From–Date To,
// Skala sama dengan file acuan lama (batas 240/480/720/960 = 1/2/3/4 site/hari dengan bobot 8):
// <1 Kurang, 1 Cukup, 2 Baik, 3 Sangat Baik, ≥4 Istimewa. Contoh MBP 30 hari: Cukup ≥ 6×1×30 = 180,
// Baik ≥ 360, Sangat Baik ≥ 540, Istimewa ≥ 720. Skala sama untuk MBP dan TS (TS: akumulasi bobot 3).
export const PRODUCTIVITY_CATEGORIES=[[4,'Istimewa'],[3,'Sangat Baik'],[2,'Baik'],[1,'Cukup'],[0,'Kurang']]
// Warna kategori (latar, teks), sama dengan skema kategori KPI di halaman lain situs ini.
export const CATEGORY_COLOR={Kurang:['B42720','FFFFFF'],Cukup:['E9C644','1E2B3C'],Baik:['497FB8','FFFFFF'],'Sangat Baik':['5EAD64','FFFFFF'],Istimewa:['1C8A73','FFFFFF']}
export const productivityCategory=(score,weights,days)=>{if(!weights)return null;const perDay=score/(weights*Math.max(1,days));return PRODUCTIVITY_CATEGORIES.find(([n])=>perDay>=n)[1]}
// capacity = jumlah poin target per hari seluruh PIC aktif; weights = jumlah akumulasi bobotnya.
const withScore=(m,days,capacity,weights)=>{
  const W=PRODUCTIVITY_WEIGHT,score_take_over=m.take_over*W.take_over,score_visit=m.check_in*W.check_in,score_backup=m.backup*W.backup
  const score=score_take_over+score_visit+score_backup,target=(capacity||0)*Math.max(1,days)
  const achievement=target?Math.round(score/target*1000)/10:null
  return withTtr({...m,capacity:capacity||0,score_pics:weights||0,score_take_over,score_visit,score_backup,score,target,achievement,category:productivityCategory(score,weights,days)},m[TTR]||[])
}
// Rank: urutan Score tertinggi ke terendah di dalam satu kelompok (PIC per NOP, NOP se-Area 1;
// selalu per jenis PIC karena data MBP dan TS dihitung terpisah). rank_total = jumlah anggota
// kelompok, dipakai untuk warna Rank (atas hijau Istimewa, bawah merah Kurang).
const withRank=rows=>{const sorted=[...rows].sort((a,b)=>(b.score||0)-(a.score||0));const rank=new Map(sorted.map((r,i)=>[r,i+1]));return rows.map(r=>({...r,rank:rank.get(r),rank_total:rows.length}))}
// Warna Rank: skala 3 warna gaya Excel, hijau (Rank 1) → kuning (tengah) → merah (terbawah).
const RANK_SCALE=[[99,190,123],[255,235,132],[248,105,107]]
export const rankColor=(rank,total)=>{if(!rank||!total)return null;const t=total>1?(rank-1)/(total-1):0,[a,b,u]=t<=.5?[RANK_SCALE[0],RANK_SCALE[1],t*2]:[RANK_SCALE[1],RANK_SCALE[2],(t-.5)*2];return[a.map((v,i)=>Math.round(v+(b[i]-v)*u).toString(16).padStart(2,'0')).join('').toUpperCase(),'1E2B3C']}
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
function responseMeta(c){const d=c.dataset;return{available_dates:c.available_dates,damage:c.damage,damage_names:DAMAGE_NAMES,date:c.date,date_from:c.date_from,date_to:c.date_to,data_available:(d.dates||[]).some(x=>x>=c.date_from&&x<=c.date_to),period:c.period,periods:c.periods,source:{filename:d.filename||null,upload_date:d.upload_date||null,date_start:d.date_start,date_end:d.date_end,kind:d.source},nops:[...new Set(c.pics.flatMap(p=>p.nops))].filter(Boolean).sort(),unmapped_pics:c.pics.filter(p=>p.active&&p.roles.includes('unmapped')).length,method:{daily:'Tanggal masing-masing aktivitas dalam rentang Date From - Date To',backup_percent:'Backup / Check-in × 100%',rh:'Nilai RH Excel pada tanggal RH Start Time'},role:c.role}}
export async function productivitySummary(query={}){
  const c=await context(query),regions=PRODUCTIVITY_REGIONS.map(regional=>{
    const pics=filterPics(c,regional),byId=new Map(pics.map(p=>[p.id,p])),rows=c.dataset.rows.filter(r=>byId.has(r.pic_id)&&matchingRow(c,byId.get(r.pic_id),r)),m=measureProductivity(rows,c.date_from,c.date_to,c.clean)
    const active=pics.filter(p=>{const x=metricsFor(c,p);return x.take_over||x.check_in||x.backup}),active_pics=active.length
    return withScore({regional,total_pics:Math.max(totalPics(c,regional),active_pics),active_pics,dual_role_pics:dualRolePics(c,regional),...m},daysInRange(c.date_from,c.date_to),active.reduce((a,p)=>a+rateOf(c,p),0),active.reduce((a,p)=>a+weightOf(c,p),0))
  })
  // Ratio of summed numerators/denominators; never average regional percentages.
  const total=regions.reduce((a,r)=>{for(const k of ['total_pics','active_pics','dual_role_pics','take_over','check_in','closing','backup','rh','anomalies','capacity','score_pics'])a[k]=(a[k]||0)+r[k];return a},{})
  total.rh=Math.round(total.rh*100)/100;total.backup_percent=total.check_in?Math.round(total.backup/total.check_in*10000)/100:null
  withTtr(total,regions.flatMap(r=>r[TTR]||[]))
  // with_nops=1 (halaman web): ringkasan semua NOP Area 1 untuk infografik.
  const nops=query.with_nops==='1'?PRODUCTIVITY_REGIONS.flatMap(regional=>nopSummary(c,regional,[...new Set(c.pics.filter(p=>p.regional===regional).flatMap(p=>p.nops))].filter(Boolean).sort())):undefined
  return{...responseMeta(c),damage_counts:damageCounts(c,''),regions,nops,total:withScore(total,daysInRange(c.date_from,c.date_to),total.capacity,total.score_pics)}
}
// Jumlah ticket (unik) yang di-take over per jenis kerusakan, mengikuti regional/NOP/jenis PIC,
// tapi tidak mengikuti filter kerusakan supaya semua jenis tetap terlihat.
function damageCounts(c,regional){
  const byId=new Map(c.pics.map(p=>[p.id,p])),counts=Object.fromEntries(DAMAGE_NAMES.map(n=>[n,new Set()]))
  for(const r of c.allRows){const p=byId.get(r.pic_id);if(!p||!p.active||(regional&&r.regional!==regional)||!inProductivityRange(r.take_over_at,c.date_from,c.date_to)||!matchingRow(c,p,r))continue;counts[damageOf(r)].add(r.ticket_no)}
  return DAMAGE_NAMES.map(name=>({name,count:counts[name].size})).filter(x=>x.count||x.name==='VSWR')
}
function pagination(query,count){const page=Number(query.page||1);if(!Number.isSafeInteger(page)||page<1)throw fail('Halaman tidak valid.');return{page:Math.min(page,Math.max(1,Math.ceil(count/50))),page_size:50,total:count,total_pages:Math.max(1,Math.ceil(count/50))}}
// Ringkasan per NOP dalam satu regional: hanya baris ticket NOP tersebut.
function nopSummary(c,regional,nops){
  const saved=c.nop
  try{
    return nops.map(nop=>{
      c.nop=nop
      const pics=filterPics(c,regional),byId=new Map(pics.map(p=>[p.id,p])),rows=c.dataset.rows.filter(r=>byId.has(r.pic_id)&&matchingRow(c,byId.get(r.pic_id),r)),m=measureProductivity(rows,c.date_from,c.date_to,c.clean)
      const active=pics.filter(p=>{const x=metricsFor(c,p);return x.take_over||x.check_in||x.backup}),active_pics=active.length
      return withScore({regional,nop,total_pics:Math.max(totalPics(c,regional),active_pics),active_pics,dual_role_pics:dualRolePics(c,regional),...m},daysInRange(c.date_from,c.date_to),active.reduce((a,p)=>a+rateOf(c,p),0),active.reduce((a,p)=>a+weightOf(c,p),0))
    })
  }finally{c.nop=saved}
}
// Rank NOP se-Area 1 (semua regional digabung), tetap mengikuti filter jenis PIC.
function areaNopRanks(c){
  const saved=c.nop;c.nop=''
  try{
    const all=PRODUCTIVITY_REGIONS.flatMap(regional=>nopSummary(c,regional,[...new Set(c.pics.filter(p=>p.regional===regional).flatMap(p=>p.nops))].filter(Boolean).sort()))
    return new Map(withRank(all).map(r=>[r.regional+'|'+r.nop,{rank:r.rank,rank_total:r.rank_total}]))
  }finally{c.nop=saved}
}
const withAreaRank=(c,rows)=>{const ranks=areaNopRanks(c);return rows.map(r=>({...r,...ranks.get(r.regional+'|'+r.nop)}))}
export async function productivityRegion(regional,query={}){
  if(!PRODUCTIVITY_REGIONS.includes(regional))throw fail('Regional tidak ditemukan.',404)
  const c=await context(query),nops=[...new Set(c.pics.filter(p=>p.regional===regional).flatMap(p=>p.nops))].filter(Boolean).sort()
  if(c.nop&&!nops.includes(c.nop))c.nop=''
  // Final Rank dihitung per kelompok NOP (sama seperti rank di file acuan, per blok NOP).
  const days=daysInRange(c.date_from,c.date_to),byNop=new Map()
  for(const p of filterPics(c,regional)){const key=c.nop||p.nops[0]||'';if(!byNop.has(key))byNop.set(key,[]);byNop.get(key).push({...p,...withScore(metricsFor(c,p),days,rateOf(c,p),weightOf(c,p))})}
  const all=[...byNop.values()].flatMap(withRank).sort((a,b)=>(b.take_over+b.check_in+b.backup)-(a.take_over+a.check_in+a.backup)||a.pic.localeCompare(b.pic,'id'))
  const paging=pagination(query,all.length),summary=(await productivitySummary({...query,date:undefined,date_from:c.date_from,date_to:c.date_to,nop:c.nop})).regions.find(r=>r.regional===regional)
  return{...responseMeta(c),damage_counts:damageCounts(c,regional),regional,nops,nop:c.nop,summary,nop_summary:withAreaRank(c,nopSummary(c,regional,nops)),pagination:paging,pics:all.slice((paging.page-1)*50,paging.page*50)}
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
      const nopPics=filterPics(c,regional).map(p=>({regional,nop,pic:p.pic,role:p.role,...withScore(metricsFor(c,p,nop),daysInRange(c.date_from,c.date_to),rateOf(c,p),weightOf(c,p))}))
      pics.push(...withRank(nopPics).sort((a,b)=>activity(b)-activity(a)||a.pic.localeCompare(b.pic,'id')))
    }
    c.nop=''
  }
  return{...responseMeta(c),damage_counts:damageCounts(c,regionalFilter),regional:regionalFilter,nop:nopFilter,regions,nops:withAreaRank(c,nops),pics}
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
  const numFmt=header=>header==='Backup %'||header==='Pencapaian'?'0.0%':'#,##0'
  const paint=(cell,bg,color)=>{cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:bg}};if(color)cell.font={color:{argb:color}}}
  const band=(sheet,label,width,color)=>{const row=sheet.addRow([label]);for(let col=1;col<=width;col++)paint(row.getCell(col),color,'FFFFFFFF')}
  // Palet per jenis PIC: MBP biru, TS oranye; tabel umum memakai navy.
  const PALETTE={base:{band:'FF17365D',head:'FF29496C',zebra:light,total:'FFD9E2EE'},MBP:{band:'FF1F5FA8',head:'FF2F7BD0',zebra:'FFE3EFFC',total:'FFC4DCF5'},TS:{band:'FFC2410C',head:'FFE8743B',zebra:'FFFDEBDD',total:'FFF9CFAF'}}
  // Kolom Score tebal; Kategori diberi warna sesuai kategorinya.
  // Kolom Score tebal; Rank diberi warna skala hijau (Rank 1) → kuning → merah (terbawah).
  const highlight=(cell,header,value,rankTotal=0)=>{if(header==='Score')cell.font={...cell.font,bold:true};else if(header==='Rank'&&value){const c=rankColor(value,rankTotal);if(c)paint(cell,'FF'+c[0],'FF'+c[1]);cell.font={...cell.font,bold:true}}}
  const rankMax=(lines,headers)=>{const i=headers.indexOf('Rank');return i<0?0:Math.max(0,...lines.map(v=>Number(v[i])||0))}
  // marks[i] = true: baris PIC yang muncul di MBP dan TS sekaligus, diberi latar kuning.
  const DUAL_FILL='FFFFF2CC'
  const table=(sheet,headers,rows,numberFrom,{total=null,palette=PALETTE.base,marks=[]}={})=>{
    const head=sheet.addRow(headers);for(let col=1;col<=headers.length;col++)paint(head.getCell(col),palette.head,'FFFFFFFF')
    const all=total?[...rows,total]:rows,rankTotal=rankMax(rows,headers)
    all.forEach((values,index)=>{const isTotal=total&&index===rows.length,row=sheet.addRow(values);for(let col=1;col<=headers.length;col++){const cell=row.getCell(col);if(isTotal)paint(cell,palette.total);else if(marks[index])paint(cell,DUAL_FILL);else if(index%2)paint(cell,palette.zebra);if(col>=numberFrom)cell.numFmt=numFmt(headers[col-1]);highlight(cell,headers[col-1],values[col-1],rankTotal)}})
    if(!rows.length)sheet.addRow(['Tidak ada data pada filter ini.'])
  }
  const pct=r=>r.backup_percent===null||r.backup_percent===undefined?null:r.backup_percent/100
  const metricHeaders=['Total PIC','PIC Beraktivitas','Take Over Ticket','Visit','Backup','Backup %','Running Hours']
  const metricValues=r=>[r.total_pics,r.active_pics,r.take_over,r.check_in,r.backup,pct(r),r.rh]
  const sum=(rows,key)=>rows.reduce((total,r)=>total+(Number(r[key])||0),0)
  // Backup % = Backup ÷ Visit (check-in), sama dengan baris regional/NOP dan website.
  const totals=rows=>{const visit=sum(rows,'check_in'),backup=sum(rows,'backup'),active_pics=sum(rows,'active_pics'),base={total_pics:sum(rows,'total_pics'),active_pics,take_over:sum(rows,'take_over'),check_in:visit,closing:sum(rows,'closing'),backup,backup_percent:visit?backup/visit*100:null,rh:sum(rows,'rh'),anomalies:sum(rows,'anomalies')};return withScore(base,daysInRange(data.date_from,data.date_to),sum(rows,'capacity'),sum(rows,'score_pics'))}

  // Sheet 1 "Ringkasan Regional": dua section, MBP (kiri, biru) dan TS (kanan, oranye) berdampingan.
  //  1) MBP vs TS per regional.  2) MBP vs TS per NOP.
  const CHART_ROWS=44
  const summary=newSheet('Ringkasan Regional','',[20,20,...Array(20).fill(15)])
  // Kolom MBP: Take Over, Visit, Backup, Backup %; TS: Take Over, Visit (TS tidak punya tugas
  // backup). Lalu Target, Score, dan Kategori di akhir.
  // Rank: NOP se-Area 1 (tabel per NOP) dan PIC dalam satu NOP (sheet NOP); tabel regional tanpa Rank.
  const scoreHeadersFor=(role,rank=false)=>['Take Over Ticket','Visit',...(role==='TS'?[]:['Backup','Backup %']),'Score',...(rank?['Rank']:[])]
  const scoreValuesFor=(role,rank=false)=>r=>[r.take_over,r.check_in,...(role==='TS'?[]:[r.backup,pct(r)]),r.score,...(rank?[r.rank??null]:[])]
  const sideHeadersFor=scoreHeadersFor
  const sideValuesFor=(role,rank=false)=>r=>r?scoreValuesFor(role,rank)(r):sideHeadersFor(role,rank).map(()=>null)
  const sideBySide=(title,keyHeaders,keyOf,rowsOf)=>{
    const k=keyHeaders.length,rank=k>1,hMbp=sideHeadersFor('MBP',rank),hTs=sideHeadersFor('TS',rank),nMbp=hMbp.length,nTs=hTs.length,w=k+nMbp+nTs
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
    const sideValuesMbp=sideValuesFor('MBP',rank),sideValuesTs=sideValuesFor('TS',rank)
    const lines=keys.map(key=>[...key,...sideValuesMbp(find(mbpRows,key)),...sideValuesTs(find(tsRows,key))])
    lines.push(['TOTAL',...Array(k-1).fill(''),...sideValuesMbp(mbpRows.length?totals(mbpRows):null),...sideValuesTs(tsRows.length?totals(tsRows):null)])
    const first=summary.rowCount+1,rankMbp=rankMax(lines.slice(0,-1).map(v=>v.slice(k,k+nMbp)),hMbp),rankTs=rankMax(lines.slice(0,-1).map(v=>v.slice(k+nMbp)),hTs)
    lines.forEach((values,index)=>{const isTotal=index===lines.length-1,row=summary.addRow(values);for(let col=1;col<=w;col++){const cell=row.getCell(col),kind=col<=k?'base':col<=k+nMbp?'MBP':'TS',heads=col<=k?null:col<=k+nMbp?hMbp:hTs,hi=col<=k?-1:col<=k+nMbp?col-k-1:col-k-nMbp-1;if(isTotal){paint(cell,PALETTE[kind].total);cell.font={bold:true}}else if(index%2)paint(cell,PALETTE[kind].zebra);cell.alignment=center;if(heads){cell.numFmt=numFmt(heads[hi]);highlight(cell,heads[hi],values[col-1],heads===hMbp?rankMbp:rankTs)}}})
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
  // Satu tabel sumber + grafik per level: Score MBP biru vs TS oranye, angka Score di batang.
  const scoreOf=r=>r?.score||0
  const scoreChart=({heading,title,rows,keyed,direction,reverse})=>{
    if(!rows.length)return
    if(info.rowCount)info.addRow([])
    info.addRow([heading]).getCell(1).font={bold:true}
    const head=info.addRow(['Regional','NOP','Score MBP','Score TS']);for(let col=1;col<=4;col++){paint(head.getCell(col),col<=2?'FF17365D':col===3?PALETTE.MBP.head:PALETTE.TS.head,'FFFFFFFF');head.getCell(col).alignment={horizontal:'center'}}
    const first=info.rowCount+1,groups=rows.map((r,i)=>keyed?(i&&rows[i-1].regional===r.regional?'':r.regional.replace('_',' ')):r.regional.replace('_',' '))
    rows.forEach((r,i)=>{const row=info.addRow([groups[i]||null,keyed?r.nop:'',scoreOf(r.m),scoreOf(r.t)]);for(const col of [3,4])row.getCell(col).numFmt='#,##0';for(let col=3;col<=4;col++)row.getCell(col).alignment={horizontal:'center'}})
    const max=Math.max(...rows.flatMap(r=>[scoreOf(r.m),scoreOf(r.t)]),0.0001)
    const labelled=key=>rows.map(r=>{const v=scoreOf(r[key]),short=v<max*0.3;return{label:Math.round(v).toLocaleString('id-ID'),labelPos:short?'outEnd':'inEnd',labelColor:short?'1E2B3C':'FFFFFF'}})
    const series=(name,col,key,color)=>({name,nameCell:{col,row:head.number},col,values:rows.map(r=>scoreOf(r[key])),color,points:labelled(key)})
    const categories=keyed?{groupCol:'A',col:'B',from:first,to:first+rows.length-1,values:rows.map(r=>r.nop),groups}:{col:'A',from:first,to:first+rows.length-1,values:groups}
    charts.push({spec:{title,sheet:INFO,direction,reverse,legend:true,format:'#,##0',categories,series:[series('MBP','C','m',PALETTE.MBP.head.slice(2)),series('TS','D','t',PALETTE.TS.head.slice(2))]}})
  }
  const findIn=(list,r,keyed)=>list.find(x=>x.regional===r.regional&&(!keyed||x.nop===r.nop))
  scoreChart({heading:'SCORE PER REGIONAL · MBP vs TS',title:'Score per Regional · MBP vs TS',direction:'col',rows:data.regions.map(r=>({regional:r.regional,m:findIn(mbp.regions,r),t:findIn(ts.regions,r)}))})
  // Per NOP: dikelompokkan per regional, diurutkan dari Score MBP tertinggi (= Rank MBP).
  scoreChart({heading:'SCORE PER NOP · MBP vs TS · SEMUA REGIONAL',title:'Score per NOP · MBP vs TS (Score MBP tertinggi di atas tiap regional)',direction:'bar',reverse:true,keyed:true,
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
