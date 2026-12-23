import fs from 'node:fs'
import {REGION_NOPS} from './constants.js'
import {MTTR_TARGETS,percentileInc} from './services.js'

// Slide MTTR B.1: empat pilar severity, tiap pilar membandingkan P90 per
// regional dan per bulan terhadap target SLA. Semua ticket satu regional
// digabung lalu dihitung P90-nya (bukan rata-rata P90 NOP).
export const SLIDE_SEVERITIES=['CRITICAL','MAJOR','MINOR','LOW']
const nopKey=value=>String(value||'').toUpperCase().replace(/^NOP\s+/,'').replace(/[^A-Z0-9]/g,'')

export function monthRange(end,count){
  if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(String(end||'')))throw Object.assign(new Error('Bulan akhir slide harus berformat YYYY-MM.'),{status:400})
  const total=Number(count||3)
  if(!Number.isInteger(total)||total<1||total>12)throw Object.assign(new Error('Jumlah bulan slide harus 1 sampai 12.'),{status:400})
  const [year,month]=end.split('-').map(Number)
  return Array.from({length:total},(_,index)=>{const date=new Date(Date.UTC(year,month-1-(total-1-index),1));return date.toISOString().slice(0,7)})
}
export const nextMonth=period=>{const [year,month]=period.split('-').map(Number);return new Date(Date.UTC(year,month,1)).toISOString().slice(0,7)}

// kpiRows: baris KPIData B.1-B.3 (nop, component, severity, mttr_hours, occurred_at)
// swfmItems: ticket SWFM komponen B_1 (nop, severity, mttr_hours, occurred_at)
// KPIData menjadi sumber utama per NOP; SWFM hanya dipakai bila NOP tersebut
// tidak memiliki ticket B.1 di KPIData pada bulan yang sama.
export function regionalB1Month({kpiRows=[],swfmItems=[]},period){
  // period YYYY-MM (bulan) atau YYYY-MM-DD (satu hari, untuk filter mingguan).
  const inPeriod=row=>String(row.occurred_at||'').slice(0,period.length)===period
  const kpi=kpiRows.filter(row=>row.component==='B_1'&&inPeriod(row)),swfm=swfmItems.filter(inPeriod)
  const result={}
  for(const [region,nops] of Object.entries(REGION_NOPS)){
    const values=Object.fromEntries(SLIDE_SEVERITIES.map(severity=>[severity,[]])),sources=new Set()
    for(const nop of nops){
      const key=nopKey(nop),kpiItems=kpi.filter(row=>nopKey(row.nop)===key),items=kpiItems.length?kpiItems:swfm.filter(row=>nopKey(row.nop)===key)
      if(items.length)sources.add(kpiItems.length?'KPIData':'SWFM')
      for(const item of items){const bucket=values[String(item.severity||'').toUpperCase()];const hours=Number(item.mttr_hours);if(bucket&&Number.isFinite(hours)&&hours>=0)bucket.push(hours)}
    }
    result[region]={sources:[...sources],severities:Object.fromEntries(SLIDE_SEVERITIES.map(severity=>{
      const list=values[severity],p90=percentileInc(list,.9)
      return [severity,{p90:p90===null?null:Math.round(p90*100)/100,tickets:list.length,target:MTTR_TARGETS[severity],achieved:p90===null?null:p90<=MTTR_TARGETS[severity]}]
    }))}
  }
  return result
}
export function hasB1Data(sourceRows,period){
  const month=regionalB1Month(sourceRows,period)
  return Object.values(month).some(region=>Object.values(region.severities).some(item=>item.tickets>0))
}

// Baseline tetap: hasil hitung file KPIData B.1-B.3 satu tahun (Jan-Nov 2026)
// disimpan di server/data/mttr-b1-baseline.json, jadi file 60-80 MB tidak perlu
// di-upload hanya untuk slide. Bulan di luar baseline tetap dari data upload.
let baselineCache
export function mttrBaseline(){
  if(baselineCache===undefined){
    try{baselineCache=JSON.parse(fs.readFileSync(new URL('./data/mttr-b1-baseline.json',import.meta.url),'utf8'))}
    catch(error){if(error.code!=='ENOENT')console.warn(`Baseline MTTR B.1 tidak terbaca: ${error.message}`);baselineCache=null}
  }
  return baselineCache
}
export function baselineB1Month(period,baseline=mttrBaseline()){
  const month=baseline?.months?.[period]
  if(!month)return null
  return Object.fromEntries(Object.keys(REGION_NOPS).map(region=>{
    const item=month[region]||{}
    return [region,{sources:item.sources||[],severities:Object.fromEntries(SLIDE_SEVERITIES.map(severity=>{
      const value=item.severities?.[severity]||{},p90=value.p90??null,target=MTTR_TARGETS[severity]
      return [severity,{p90,tickets:Number(value.tickets)||0,target,achieved:p90===null?null:p90<=target}]
    }))}]
  }))
}

// Daftar hari YYYY-MM-DD dari..sampai (maks 31 hari) untuk slide mingguan per hari.
export function dayRange(from,to){
  const ok=v=>/^\d{4}-\d{2}-\d{2}$/.test(v);if(!ok(from)||!ok(to)||from>to)return null
  const days=[];for(let d=new Date(from+'T00:00:00Z');d.toISOString().slice(0,10)<=to&&days.length<31;d.setUTCDate(d.getUTCDate()+1))days.push(d.toISOString().slice(0,10))
  return days
}
