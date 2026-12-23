import {enrichDashboardReview} from './dashboard-review.js'
import {productivitySummary,productivityRegion,productivityTickets,productivityRoster,saveProductivityPics,productivityHierarchy,productivityWorkbookBuffer} from './productivity.js'
import {enrichWorkConditions} from './work-condition.js'
import {freshnessTypes,buildFreshness} from './data-freshness.js'
import express from 'express'
import multer from 'multer'
import ExcelJS from 'exceljs'
import fs from 'node:fs/promises'
import path from 'node:path'
import {BOOK1_START_COLUMNS, DEFAULT_REPORT_PROMPT, NOP_ORDER, REGION_NOPS, ROW_DEFINITIONS} from './constants.js'
import {DATA_DIR, RUNS_DIR, SERVER_DIR, TEMPLATE_PATH, WEB_DIR} from './config.js'
import {databaseEnabled, deleteHistory, initDb, latestPreventiveUpload, listHistory, loadKpiCategoryExport, loadPreviousHistoryDataset, loadPreventiveRows, preventiveAvailablePeriods, saveKpiCategoryExport, savePreventiveUpload} from './db.js'
import {assertRunId, buildAnalysis, buildMttrMetrics, createRun, MTTR_TARGETS, dashboardPayload, generateReport, loadDataset, loadState, MTTR_TARGETS_BY_COMPONENT, parseKpiCategoryExport, processRun, saveState, uploadAndProcess, uploadTicketMttrSummary, ValidationError} from './services.js'
import {buildPreventiveDashboard, parsePreventiveWorkbook} from './preventive.js'
import {patchTemplate} from './export-xlsx.js'
import {siteData,siteDataForUploadMonth,listSites,listPunchlistSites,buildPunchlistSummaryWorkbook,classifyOtherPunchlistNotes,savePunchlistManualClassification,savePunchlistNote,analyzeSite,parseSiteSource,saveSiteSource,saveEvaluation} from './pm-site.js'
import {workOrderKey} from './preventive.js'
import {gensetData,analyzeGenset,saveGensetEvaluation,enrichGensetSource} from './pm-genset.js'
import {preventiveUploadHistory,applicationUploadHistory} from './db.js'
import {buildKpiB13Summaries,parseKpiB13} from './kpi-b13.js'
import {normalizeExcelUpload} from './xls-convert.js'
import {baselineB1Month,dayRange,hasB1Data,monthRange,nextMonth,regionalB1Month,SLIDE_SEVERITIES} from './mttr-slide.js'
import {rcaDashboard,rcaSnapshots,rcaTemplate,syncRcaGoogle} from './rca.js'
import {improvementDashboard,updateImprovement,revertImprovementEdit,approveImprovement,importActivityProgressCsv,addImprovementEvidence,removeImprovementEvidence} from './improvement-sumbagsel.js'

// Keep Multer's callback synchronous. Apart from rejecting invalid uploads later
// with assertXlsx(), this avoids the async fileFilter crash path in older Multer.
const synchronousUploadFilter=(_req,_file,callback)=>callback(null,true)
const app=express(), upload=multer({
  storage:multer.memoryStorage(),
  limits:{fileSize:25*1024*1024},
  fileFilter:synchronousUploadFilter
})
// Sumber PM Site (terutama KPIData B.1-B.3 satu tahun) bisa 60-80 MB.
const sourceUploadMaxMb=Number(process.env.SOURCE_UPLOAD_MAX_MB)||150
const sourceUpload=multer({
  storage:multer.memoryStorage(),
  limits:{fileSize:sourceUploadMaxMb*1024*1024},
  fileFilter:synchronousUploadFilter
})
const evidenceUpload=multer({
  storage:multer.memoryStorage(),
  limits:{fileSize:8*1024*1024,files:50},
  fileFilter:synchronousUploadFilter
})
// Hostinger serves the app behind a reverse proxy; trust one hop so req.ip is the
// visitor's address. Override with TRUST_PROXY (e.g. "false") when needed.
app.set('trust proxy',process.env.TRUST_PROXY===undefined?1:(/^\d+$/.test(process.env.TRUST_PROXY)?Number(process.env.TRUST_PROXY):!['0','false','no'].includes(process.env.TRUST_PROXY.toLowerCase())))
// Small in-memory per-IP limiter for endpoints that spend Gemini quota or call
// external services. The site has no login, so this caps abuse of those calls.
function rateLimit({windowMs,max,message}){
  const hits=new Map()
  setInterval(()=>{const now=Date.now();for(const [key,entry] of hits)if(entry.reset<=now)hits.delete(key)},windowMs).unref()
  return (req,res,next)=>{
    const now=Date.now(),key=req.ip||req.socket?.remoteAddress||'unknown'
    let entry=hits.get(key)
    if(!entry||entry.reset<=now){entry={count:0,reset:now+windowMs};hits.set(key,entry)}
    entry.count+=1
    if(entry.count>max){res.setHeader('Retry-After',String(Math.ceil((entry.reset-now)/1000)));return res.status(429).json({detail:message})}
    next()
  }
}
const externalCallLimit=rateLimit({windowMs:60*1000,max:Number(process.env.AI_RATE_LIMIT_PER_MINUTE||15),message:'Terlalu banyak permintaan. Coba lagi dalam satu menit.'})
// API clients do not send compressed JSON. Reject encoded request bodies before
// body-parser can create a decompression stream.
app.use(express.json({limit:'5mb',inflate:false}))
// Static assets are versioned in index.html/app.js. no-cache prevents a proxy
// from pairing a freshly deployed app.js with an older CSS or PM module.
app.use('/static',express.static(`${WEB_DIR}/static`,{etag:true,maxAge:0,setHeaders(res){res.setHeader('Cache-Control','no-cache, max-age=0, must-revalidate')}}))
const improvementEvidenceDir=path.join(DATA_DIR,'improvement-evidence')
app.use('/evidence/improvement',express.static(improvementEvidenceDir,{etag:true,maxAge:0,setHeaders(res){res.setHeader('Cache-Control','private, max-age=0, must-revalidate')}}))
app.get('/',(_req,res)=>res.sendFile(`${WEB_DIR}/index.html`))
app.get('/api/health',(_req,res)=>res.json({status:'ok',runtime:'node'}))
app.get('/api/productivity/summary',asyncHandler(async(req,res)=>{res.setHeader('Cache-Control','no-store');res.json(await productivitySummary(req.query))}))
app.get('/api/productivity/regions/:regional',asyncHandler(async(req,res)=>{res.setHeader('Cache-Control','no-store');res.json(await productivityRegion(req.params.regional,req.query))}))
app.get('/api/productivity/tickets',asyncHandler(async(req,res)=>{res.setHeader('Cache-Control','no-store');res.json(await productivityTickets(req.query))}))
app.get('/api/productivity/hierarchy',asyncHandler(async(req,res)=>{res.setHeader('Cache-Control','no-store');res.json(await productivityHierarchy(req.query))}))
app.get('/api/productivity/export.xlsx',asyncHandler(async(req,res)=>{const {buffer,filename}=await productivityWorkbookBuffer(req.query);res.set({'content-type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','content-disposition':`attachment; filename="${filename}"`,'cache-control':'no-store'});res.send(Buffer.from(buffer))}))
app.get('/api/productivity/pics',asyncHandler(async(req,res)=>{res.setHeader('Cache-Control','no-store');res.json(await productivityRoster(req.query))}))
app.post('/api/productivity/pics',asyncHandler(async(req,res)=>res.json(await saveProductivityPics(req.body))))
app.get('/api/config',(_req,res)=>res.json({regions:REGION_NOPS,default_prompt:DEFAULT_REPORT_PROMPT,database_enabled:databaseEnabled}))

app.get('/api/rca/snapshots',asyncHandler(async(_req,res)=>res.json({items:await rcaSnapshots()})))
app.post('/api/rca/sync',externalCallLimit,asyncHandler(async(req,res)=>res.json(await syncRcaGoogle({sheetName:req.body?.sheet_name||''}))))
app.get('/api/rca/dashboard',asyncHandler(async(req,res)=>res.json(await rcaDashboard(req.query))))
app.post('/api/rca/template',asyncHandler(async(req,res)=>res.json(await rcaTemplate(req.body||{}))))

app.get('/api/improvement-sumbagsel',asyncHandler(async(req,res)=>{res.setHeader('Cache-Control','no-store');res.json(await improvementDashboard(req.query))}))
app.post('/api/improvement-sumbagsel/activity-import',upload.single('file'),asyncHandler(async(req,res)=>{assertCsv(req.file);res.json(await importActivityProgressCsv(req.file.buffer,req.file.originalname))}))
app.post('/api/improvement-sumbagsel/:siteId/evidence',evidenceUpload.array('files',50),asyncHandler(async(req,res)=>{
  const files=Array.isArray(req.files)?req.files:[]
  if(!files.length)throw new HttpError(400,'Pilih minimal satu foto evidence.')
  files.forEach(assertEvidenceImage)
  const safeSiteId=String(req.params.siteId||'').replace(/[^a-z0-9_-]/gi,'_')
  if(!safeSiteId)throw new HttpError(422,'Site ID tidak valid.')
  await fs.mkdir(improvementEvidenceDir,{recursive:true})
  const evidence_links=[]
  for(const [index,file] of files.entries()){
    const extension=file.mimetype==='image/png'?'png':'jpg'
    const filename=`${safeSiteId}-${Date.now()}-${index}-${Math.random().toString(36).slice(2,10)}.${extension}`
    await fs.writeFile(path.join(improvementEvidenceDir,filename),file.buffer,{flag:'wx'})
    evidence_links.push(`/evidence/improvement/${filename}`)
  }
  const result=await addImprovementEvidence(req.params.siteId,evidence_links,req.body?.expected_revision)
  res.status(201).json({evidence_links,evidence_items:result.evidence_items,site:result.site})
}))
app.delete('/api/improvement-sumbagsel/:siteId/evidence',asyncHandler(async(req,res)=>{
  const evidence_link=String(req.body?.evidence_link||'')
  const result=await removeImprovementEvidence(req.params.siteId,evidence_link,req.body?.expected_revision)
  const match=evidence_link.match(/^\/evidence\/improvement\/([A-Za-z0-9._-]+)$/)
  if(match&&!/^\.+$/.test(match[1]))await fs.rm(path.join(improvementEvidenceDir,match[1]),{force:true})
  res.json({evidence_items:result.evidence_items,site:result.site})
}))
app.get('/api/improvement-sumbagsel/export.xlsx',asyncHandler(async(req,res)=>{
  const payload=await improvementDashboard(req.query), workbook=new ExcelJS.Workbook(), sheet=workbook.addWorksheet('Site Priority Enhancement')
  const columns=[['Site ID','site_id'],['Site Name','site_name'],['NOP','nop'],['Priority Enhancement','priority_enhancement'],['Responsibility','responsibility'],['PIC Team Lapangan','pic_team_lapangan'],['RC Category','rca'],['Action Cat','action_cat'],['Program','program'],['Detail Program Activity','detail_program_activity'],['PO HTDE 2026','po_htde_2026'],['PO Upgrade Daya 2026','po_upgrade_daya_2026'],['Status','status'],['Week Plan','plan_week'],['Date Plan','plan_date'],['Problem Dependency','problem_dependency'],['Remark / Progress','remark_progress']]
  sheet.columns=columns.map(([header,key])=>({header,key,width:Math.max(14,Math.min(36,header.length+8))}))
  payload.sites.forEach(site=>sheet.addRow(Object.fromEntries(columns.map(([,key])=>[key,site[key]??'']))))
  sheet.getRow(1).font={bold:true,color:{argb:'FFFFFFFF'}};sheet.getRow(1).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF29496C'}}
  sheet.views=[{state:'frozen',ySplit:1}];sheet.autoFilter={from:'A1',to:{row:Math.max(1,sheet.rowCount),column:columns.length}}
  const buffer=await workbook.xlsx.writeBuffer();res.set({'content-type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','content-disposition':'attachment; filename="Site-Priority-Enhancement-Sumbagsel.xlsx"'});res.send(Buffer.from(buffer))
}))
app.put('/api/improvement-sumbagsel/:siteId',asyncHandler(async(req,res)=>res.json(await updateImprovement(req.params.siteId,req.body||{}))))
app.post('/api/improvement-sumbagsel/:siteId/revert-edit',asyncHandler(async(req,res)=>res.json(await revertImprovementEdit(req.params.siteId,req.body||{}))))
app.post('/api/improvement-sumbagsel/:siteId/approval',asyncHandler(async(req,res)=>res.json(await approveImprovement(req.params.siteId,req.body||{}))))

app.post('/api/runs',asyncHandler(async(_req,res)=>res.json(await createRun(RUNS_DIR))))
app.get('/api/runs/:id',asyncHandler(async(req,res)=>{try{res.json(await loadState(RUNS_DIR,req.params.id))}catch(error){const dataset=await loadDataset(RUNS_DIR,req.params.id).catch(()=>null);if(!dataset)throw error;res.json({id:req.params.id,upload:null,processed:true,report:null,prompt:'',history:true})}}))
app.post('/api/runs/:id/upload',upload.single('file'),asyncHandler(async(req,res)=>{await normalizeExcelUpload(req.file);assertXlsx(req.file);assertDate(req.body.upload_date);res.json(await uploadAndProcess(RUNS_DIR,req.params.id,req.file,req.body.upload_date,req.body.reporting_type))}))
app.post('/api/runs/:id/ticket-summary',upload.single('file'),asyncHandler(async(req,res)=>{assertXlsx(req.file);if(!String(req.body.nop||'').trim())throw new HttpError(422,'Pilih NOP untuk Ticket Summary.');res.json(await uploadTicketMttrSummary(RUNS_DIR,req.params.id,req.file,req.body.nop))}))
app.post('/api/runs/:id/process',asyncHandler(async(req,res)=>{const dataset=await processRun(RUNS_DIR,req.params.id);res.json({ok:true,date:dataset.date})}))
app.get('/api/runs/:id/dashboard',asyncHandler(async(req,res)=>{
  const payload=await dashboardPayload(RUNS_DIR,req.params.id,req.query.region||null,req.query.nop||null,req.query.category||null,req.query.baseline_run_id||null)
  // Sumber SWFM besar hanya dibaca saat konsumen memang meminta ticket summary.
  // Tampilan utama dan filter eKPI tidak memakainya; detail Peningkatan KPI
  // memiliki endpoint bulan sendiri.
  if(req.query.include_ticket_summary==='1'){
    try{
      const derived=deriveTicketMttrByNop(await siteData({sourceKinds:['master','swfm']}),payload.dataset.nops.map(item=>item.name),payload.dataset.reporting_period?.source_period||String(payload.dataset.date||'').slice(0,7))
      payload.dataset.ticket_summaries={...(payload.dataset.ticket_summaries||{}),...derived}
    }catch(error){
      console.warn(`Ticket summary tidak tersedia untuk run ${req.params.id}: ${error.message}`)
      payload.ticket_summary_warning='Ticket summary PM sementara tidak tersedia. Dashboard KPI utama tetap dapat digunakan.'
    }
  }
  res.json(payload)
}))
app.get('/api/mttr-slide',asyncHandler(async(req,res)=>{
  // periods=YYYY-MM,YYYY-MM,... memilih bulan pembanding secara manual (maks 12).
  const picked=String(req.query.periods||'').split(',').map(v=>v.trim()).filter(Boolean)
  if(picked.some(v=>!/^\d{4}-(0[1-9]|1[0-2])$/.test(v))||picked.length>12)throw Object.assign(new Error('Bulan pembanding harus YYYY-MM, maksimal 12.'),{status:400})
  // from/to=YYYY-MM-DD (filter mingguan): satu batang per hari, bukan per bulan.
  const days=req.query.from?dayRange(String(req.query.from),String(req.query.to||req.query.from)):null
  if(req.query.from&&!days)throw Object.assign(new Error('Rentang harus YYYY-MM-DD.'),{status:400})
  const months=days||(picked.length?[...new Set(picked)].sort():monthRange(String(req.query.end||''),req.query.months)),snapshots=new Map()
  // Simpan hanya SATU snapshot di memori. Snapshot satu bulan bisa ratusan MB;
  // menyimpan semua bulan pilihan sekaligus membuat Node kehabisan heap.
  const rowsFor=async period=>{if(!snapshots.has(period)){snapshots.clear();snapshots.set(period,await siteDataForUploadMonth(period).then(({data})=>({kpiRows:combinedKpiB13Rows(data),swfmItems:swfmB1Items(data)})))}return snapshots.get(period)}
  const result=[]
  for(const period of months){
    // Bulan yang ada di baseline tetap (file KPIData satu tahun) dipakai langsung.
    const baseline=period.length===7&&baselineB1Month(period)
    if(baseline){result.push({period,snapshot:'baseline',regions:baseline});continue}
    // Upload closing bulan berikutnya biasanya paling lengkap untuk bulan ini,
    // jadi snapshot bulan berikutnya dicoba lebih dulu.
    let chosen=null,chosenFrom=null
    for(const candidate of [nextMonth(period.slice(0,7)),period.slice(0,7)]){const rows=await rowsFor(candidate);if(hasB1Data(rows,period)){chosen=rows;chosenFrom=candidate;break}}
    result.push({period,snapshot:chosenFrom,regions:chosen?regionalB1Month(chosen,period):null})
  }
  res.setHeader('Cache-Control','no-store')
  res.json({component:'B_1',daily:!!days,label:'Restoration Impact Service Incident Alarm',severities:SLIDE_SEVERITIES,targets:MTTR_TARGETS,regions:Object.keys(REGION_NOPS),months:result})
}))
app.get('/api/runs/:id/mttr-boosting',asyncHandler(async(req,res)=>{
  const dataset=await loadDataset(RUNS_DIR,req.params.id),period=boostingPeriod(req.query,dataset.date),range=boostingRange(req.query),sourceSnapshot=await snapshotForRange(period,range),data=withinRange(sourceSnapshot.data,range)
  const selected=dataset.nops.filter(item=>(!req.query.region||item.region===req.query.region)&&(!req.query.nop||item.name===req.query.nop)),names=selected.map(item=>item.name)
  const b13Rows=combinedKpiB13Rows(data).filter(row=>inDateRange(row.occurred_at,range)),swfmSummaries=deriveTicketMttrByNop(data,names),kpiSummaries=buildKpiB13Summaries(b13Rows,names)
  const ticket_summaries=mergeTicketSummaries(names,swfmSummaries,kpiSummaries,period)
  const available_periods=sourceSnapshot.available_periods
  const kpiB13Sources=(data.sources||[]).filter(source=>String(source.source_kind||'').startsWith('kpi_b13'))
  const sourceDates=kpiB13Sources.flatMap(source=>[source.date_start,source.date_end]).map(value=>String(value||'').slice(0,10)).filter(value=>/^\d{4}-\d{2}-\d{2}$/.test(value)).sort()
  const rowDates=b13Rows.map(row=>String(row.occurred_at||'').slice(0,10)).filter(value=>/^\d{4}-\d{2}-\d{2}$/.test(value)).sort()
  const dates=sourceDates.length?sourceDates:rowDates
  const data_window={start:dates[0]||null,end:dates.at(-1)||null,records:b13Rows.filter(row=>String(row.occurred_at||'').slice(0,7)===period).length,sources:kpiB13Sources.map(source=>({regional:source.regional||'',filename:source.filename||'',upload_date:String(source.upload_date||'').slice(0,10)}))}
  const available_dates=[...new Set(combinedKpiB13Rows(data).map(row=>String(row.occurred_at||'').slice(0,10)).filter(value=>/^\d{4}-\d{2}-\d{2}$/.test(value)))].sort()
  res.json({period,date_from:range?.from||null,date_to:range?.to||null,available_periods,available_dates,ticket_summaries:withoutSimulationRows(ticket_summaries),debug:buildBoostingDebug(ticket_summaries),data_window,source:sourceSnapshot.historical?'Snapshot file berdasarkan bulan tanggal upload: KPIData B.1-B.3 dengan fallback Ticket SWFM':'KPIData B.1-B.3 dengan fallback Ticket SWFM'})
}))

app.post('/api/runs/:id/report',externalCallLimit,asyncHandler(async(req,res)=>{
  const {prompt,region=null,nop=null,category=null,analysis:filteredAnalysis=null}=req.body||{};if(!String(prompt||'').trim())throw new HttpError(422,'Prompt wajib diisi.')
  // Dashboard hasil filter dirangkai di browser dari beberapa snapshot. Gunakan
  // analisis itu saat tersedia agar AI Report konsisten dengan tabel/visual yang
  // sedang tampil (termasuk Closing bulan sebelumnya), bukan selalu run terakhir.
  const hasFilteredAnalysis=filteredAnalysis&&typeof filteredAnalysis==='object'&&!Array.isArray(filteredAnalysis)&&Array.isArray(filteredAnalysis.current_nops)
  const dataset=await loadDataset(RUNS_DIR,req.params.id),baseline=await loadPreviousHistoryDataset(req.params.id,dataset.date,dataset.reporting_period?.type||'current')
  const analysis=hasFilteredAnalysis?{...filteredAnalysis,filter:{...(filteredAnalysis.filter||{}),region,nop,category:category||filteredAnalysis.filter?.category||null}}:buildAnalysis(dataset,region,nop,category,baseline),text=await generateReport(prompt,analysis)
  try{const state=await loadState(RUNS_DIR,req.params.id);state.prompt=prompt;state.report={text,region,nop,category};await saveState(RUNS_DIR,state)}catch{}
  res.json({text})
}))

app.get('/api/history',asyncHandler(async(req,res)=>res.json({items:await listHistory(req.query)})))
app.get('/api/uploads',asyncHandler(async(req,res)=>res.json({items:await applicationUploadHistory(req.query.page)})))
const categoryLabel=value=>({K:'Kurang',C:'Cukup',B:'Baik',BS:'Baik Sekali',IS:'Istimewa'}[String(value||'').trim().toUpperCase()]||String(value||'').trim())
app.get('/api/kpi-category-export',asyncHandler(async(req,res)=>{
  const saved=await loadKpiCategoryExport(),base=saved?.dataset||{kind:'kpi_category_export',rows:[],periods:[]}
  const byKey=new Map((base.rows||[]).map(row=>[`${row.period}|${row.name}`,{...row}]))
  let activePeriod=''
  if(req.query.run_id){
    const active=await loadDataset(RUNS_DIR,req.query.run_id).catch(()=>null)
    activePeriod=String(active?.reporting_period?.source_period||active?.date||'').slice(0,7)
    for(const item of active?.nops||[]){
      if(!activePeriod||!item.name)continue
      const key=`${activePeriod}|${item.name}`,previous=byKey.get(key)||{}
      byKey.set(key,{...previous,name:item.name,region:item.region,period:activePeriod,son_l1_category:categoryLabel(item.values?.category)})
    }
  }
  const requestedPeriods=String(req.query.periods||'').split(',').filter(value=>/^\d{4}-\d{2}$/.test(value)),allowedPeriods=new Set(requestedPeriods)
  const rows=[...byKey.values()].filter(row=>(!requestedPeriods.length||allowedPeriods.has(row.period))&&(!req.query.region||row.region===req.query.region)&&(!req.query.nop||row.name===req.query.nop)).sort((a,b)=>a.period.localeCompare(b.period)||a.name.localeCompare(b.name))
  const dataset={...base,rows,row_count:rows.length,periods:[...new Set(rows.map(row=>row.period))],active_period:activePeriod||null,active_son_source:activePeriod?'eKPI Automation':null}
  res.json(saved?{...saved,dataset}:{dataset})
}))
app.post('/api/kpi-category-export',upload.single('file'),asyncHandler(async(req,res)=>{
  assertXlsx(req.file);assertDate(req.body.upload_date)
  const dataset=await parseKpiCategoryExport(req.file.buffer)
  res.json(await saveKpiCategoryExport(req.file.originalname,req.body.upload_date,dataset))
}))
app.get('/api/master-site/upload',asyncHandler(async(_req,res)=>{const data=await siteData({sourceKinds:['master']});res.json({latest_upload:(data.sources||[]).find(source=>source.source_kind==='master')||null})}))
app.get('/api/data-freshness',asyncHandler(async(_req,res)=>{
  // Freshness is informational. Return remaining sources when one history table
  // or a legacy upload is unavailable, rather than failing the entire page.
  const settled=await Promise.allSettled(freshnessTypes.map(async([key])=>[key,(await applicationUploadHistory(key))[0]||null]))
  const pairs=settled.flatMap(result=>result.status==='fulfilled'?[result.value]:[])
  const failed=settled.flatMap((result,index)=>result.status==='rejected'?[freshnessTypes[index][0]]:[])
  if(failed.length)console.warn(`Freshness source tidak tersedia: ${failed.join(', ')}`)
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jakarta',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
  res.json({today,items:buildFreshness(Object.fromEntries(pairs),today),unavailable_sources:failed})
}))
app.delete('/api/history',asyncHandler(async(req,res)=>{const rawIds=Array.isArray(req.body?.run_ids)?req.body.run_ids:[];const ids=[...new Set(rawIds.filter(Boolean).map(assertRunId))];if(!ids.length)throw new HttpError(400,'Pilih minimal satu KPI history.');const deleted=await deleteHistory(ids);await Promise.all(ids.map(id=>fs.rm(path.join(RUNS_DIR,id),{recursive:true,force:true})));res.json({deleted})}))

app.post('/api/preventive/upload',upload.single('file'),asyncHandler(async(req,res)=>{assertXlsx(req.file);assertDate(req.body.upload_date);const dataset=await parsePreventiveWorkbook(req.file.buffer,req.file.originalname);const page=req.body.upload_page||dataset.maintenance_kind;if(!['dashboard','genset','site'].includes(page))throw new HttpError(422,'Halaman upload tidak valid.');if(page!=='dashboard'&&page!==dataset.maintenance_kind)throw new HttpError(422,'Jenis file tidak sesuai halaman PM.');dataset.upload_page=page;const uploadId=crypto.randomUUID(),replaced=await savePreventiveUpload(uploadId,req.body.upload_date,req.file.originalname,dataset);const dataMonth=String(dataset.data_month||req.body.upload_date||'').slice(0,7);if(page==='site')queuePunchlistAutoClassification({month:dataMonth},['punchlist_l0']);res.json({upload_id:uploadId,upload_date:req.body.upload_date,filename:req.file.originalname,row_count:dataset.row_count,data_month:dataset.data_month,date_start:dataset.date_start,date_end:dataset.date_end,replaced_upload_count:replaced,auto_classification:page==='site'})}))
app.get('/api/preventive/uploads',asyncHandler(async(req,res)=>res.json({items:await preventiveUploadHistory(req.query.page||'dashboard')})))
const preventivePeriod=query=>{
  const period=String(query.month||query.date_from||query.date_to||'').slice(0,7)
  return /^\d{4}-\d{2}$/.test(period)?period:null
}
const preventiveSourceData=async (query,{includePunchlist=false}={})=>{
  const period=preventivePeriod(query)
  if(!period){
    const data=await siteData({includeKpiB13:false,includeEvaluations:true,includePunchlist})
    data.pm=await loadPreventiveRows({dateFrom:query.date_from,dateTo:query.date_to})
    return data
  }
  const snapshot=await siteDataForUploadMonth(period,{includeKpiB13:false,includeEvaluations:true,includePunchlist})
  const lastDay=new Date(Date.UTC(Number(period.slice(0,4)),Number(period.slice(5,7)),0)).getUTCDate()
  snapshot.data.pm=await loadPreventiveRows({dateFrom:`${period}-01`,dateTo:`${period}-${String(lastDay).padStart(2,'0')}`})
  return snapshot.data
}
// Punchlist mengikuti satu periode aktif seperti PM Dashboard/Site/Genset.
const punchlistSourceData=async query=>{
  // Punchlist mengikuti filter bulan PM lainnya. Jangan scan seluruh arsip
  // saat bulan belum dipilih; gunakan bulan aktif sebagai default.
  const availablePeriods=await preventiveAvailablePeriods('site')
  const period=preventivePeriod(query)||availablePeriods[0]||new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',timeZone:'Asia/Jakarta'}).format(new Date()).slice(0,7)
  const data=await preventiveSourceData({...query,month:period,date_from:`${period}-01`,date_to:`${period}-${String(new Date(Date.UTC(Number(period.slice(0,4)),Number(period.slice(5,7)),0)).getUTCDate()).padStart(2,'0')}`},{includePunchlist:true})
  data.available_preventive_periods=availablePeriods
  return data
}
// Klasifikasi Lainnya dijalankan otomatis di server. Hash catatan pada tabel
// klasifikasi memastikan catatan yang sama tidak pernah dikirim ulang ke Gemini.
const punchlistAutoJobs=new Map()
const queuePunchlistAutoClassification=(query={},levels=['punchlist_l0','review_l1'],initialData=null)=>{
  const month=preventivePeriod(query)
  if(!databaseEnabled||!month)return false
  let queued=false
  for(const level of levels){
    const jobKey=`${month}|${level}`
    if(punchlistAutoJobs.has(jobKey))continue
    queued=true
    const job=(async()=>{
      try{
        for(let batch=0;batch<120;batch++){
          // Permintaan halaman sudah memuat data bulan aktif. Gunakan payload yang
          // sama untuk batch pertama agar klasifikasi otomatis tidak membaca ulang
          // seluruh PM Site tepat setelah respons halaman selesai disusun.
          const data=batch===0&&initialData?initialData:await punchlistSourceData({month})
          const result=await classifyOtherPunchlistNotes(data,{month,level},25)
          if(!result.processed||!result.remaining)break
          await new Promise(resolve=>setTimeout(resolve,250))
        }
      }catch(error){console.warn(`Klasifikasi otomatis Punchlist ${level} gagal: ${error.message}`)}
      finally{punchlistAutoJobs.delete(jobKey)}
    })()
    punchlistAutoJobs.set(jobKey,job)
  }
  return queued||levels.some(level=>punchlistAutoJobs.has(`${month}|${level}`))
}
const preventiveDashboardPayload=async query=>{const source=await preventiveSourceData(query),rows=source.pm||[],reviewedRows=enrichWorkConditions(enrichDashboardReview(rows,source),source),payload=buildPreventiveDashboard(reviewedRows,query.date_from,query.date_to,query.nop,query.site_id,'','','','','','','','','',query.regional),general=buildPreventiveDashboard(reviewedRows,query.date_from,query.date_to,query.nop,query.site_id,query.search,query.maintenance_type,query.status,query.pic,query.interval,query.type_power,query.scope_item,query.schedule_state,query.needs_attention,query.regional);payload.rows=enrichWorkConditions(enrichDashboardReview(general.rows,source),source);payload.general_count=payload.rows.length;payload.latest_upload=(await preventiveUploadHistory(query.maintenance_type||'dashboard',true))[0]||null;return payload}
app.get('/api/preventive/dashboard/export.xlsx',asyncHandler(async(req,res)=>{const payload=await preventiveDashboardPayload(req.query),workbook=buildPreventiveProgressWorkbook(payload,req.query),buffer=await workbook.xlsx.writeBuffer(),period=String(req.query.date_from||'preventive').slice(0,7);res.set({'content-type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','content-disposition':`attachment; filename="Progress-PM-${period}.xlsx"`});res.send(Buffer.from(buffer))}))
app.get('/api/preventive/dashboard',asyncHandler(async(req,res)=>res.json(await preventiveDashboardPayload(req.query))))

app.get('/api/pm-genset/detail',asyncHandler(async(req,res)=>{const data=await gensetData({dateFrom:req.query.date_from,dateTo:req.query.date_to}),pm=data.pm?.findLast(row=>row.maintenance_kind==='genset'&&workOrderKey(row)===req.query.id);if(!pm)throw new HttpError(404,'Pekerjaan PM Genset tidak ditemukan.');res.json(analyzeGenset(pm,data,req.query.window_days?{windowDays:Number(req.query.window_days)}:{}))}))
app.put('/api/pm-genset/evaluation',asyncHandler(async(req,res)=>{const data=await gensetData({dateFrom:req.body.date_from,dateTo:req.body.date_to}),pm=data.pm?.findLast(row=>row.maintenance_kind==='genset'&&workOrderKey(row)===req.body.id);if(!pm)throw new HttpError(404,'Pekerjaan PM Genset tidak ditemukan.');res.json(await saveGensetEvaluation(pm,req.body))}))

app.get('/api/pm-site',asyncHandler(async(req,res)=>res.json(listSites(await preventiveSourceData(req.query,{includePunchlist:true}),req.query))))
app.get('/api/punchlist',asyncHandler(async(req,res)=>{const data=await punchlistSourceData(req.query),payload=await listPunchlistSites(data,req.query),auto_classification=queuePunchlistAutoClassification(req.query,undefined,data);res.json({...payload,auto_classification})}))
app.get('/api/punchlist/export.xlsx',asyncHandler(async(req,res)=>{
  const data=await punchlistSourceData(req.query),payload=await listPunchlistSites(data,req.query)
  const level=req.query.level==='review_l1'?'review_l1':'punchlist_l0'
  const summary=level==='review_l1'?payload.summary:payload.l0_summary
  const workbook=buildPunchlistSummaryWorkbook(summary,level)
  const buffer=await workbook.xlsx.writeBuffer()
  const period=String(summary.month||payload.selected_month||'periode-aktif').replace(/[^0-9-]/g,'')
  res.set({'content-type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','content-disposition':`attachment; filename="PM-Punchlist-${level}-${period}.xlsx"`})
  res.send(Buffer.from(buffer))
}))
app.post('/api/punchlist/export.xlsx',asyncHandler(async(req,res)=>{
  const filters=req.body?.filters||{},images=req.body?.images
  if(!Array.isArray(images)||images.length!==3||images.some(image=>typeof image!=='string'||!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(image)||image.length>1500000))throw new HttpError(422,'Tiga gambar infografik diperlukan untuk ekspor Excel.')
  const data=await punchlistSourceData(filters),payload=await listPunchlistSites(data,filters)
  const level=filters.level==='review_l1'?'review_l1':'punchlist_l0'
  const summary=level==='review_l1'?payload.summary:payload.l0_summary
  const buffer=await buildPunchlistSummaryWorkbook(summary,level,images).xlsx.writeBuffer()
  const period=String(summary.month||payload.selected_month||'periode-aktif').replace(/[^0-9-]/g,'')
  res.set({'content-type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','content-disposition':`attachment; filename="PM-Punchlist-${level}-${period}.xlsx"`})
  res.send(Buffer.from(buffer))
}))
app.post('/api/punchlist/classify-others',externalCallLimit,asyncHandler(async(req,res)=>res.json(await classifyOtherPunchlistNotes(await punchlistSourceData(req.body||{}),req.body||{},req.body?.limit))))
app.put('/api/punchlist/classification',asyncHandler(async(req,res)=>res.json(await savePunchlistManualClassification(await punchlistSourceData(req.body||{}),req.body||{}))))
app.put('/api/punchlist/:siteId',asyncHandler(async(req,res)=>{const saved=await savePunchlistNote(req.params.siteId,req.body);queuePunchlistAutoClassification(req.body||{},['review_l1']);res.json(saved)}))
app.post('/api/pm-site/sources/:kind',sourceUpload.single('file'),asyncHandler(async(req,res)=>{assertXlsx(req.file);assertDate(req.body.upload_date);const kinds=['master','ggr','inap','swfm','kpi_b13_r01','kpi_b13_r02','kpi_b13_r10'];if(!kinds.includes(req.params.kind))throw new HttpError(422,'Jenis sumber upload tidak valid.');const regionByKind={kpi_b13_r01:'R01_Sumbagut',kpi_b13_r02:'R02_Sumbagsel',kpi_b13_r10:'R10_Sumbagteng'},region=regionByKind[req.params.kind];const dataset=region?await parseKpiB13(req.file.buffer,region):await enrichGensetSource(req.file.buffer,req.params.kind,await parseSiteSource(req.file.buffer,req.params.kind));res.json(await saveSiteSource(req.params.kind,req.file.originalname,req.body.upload_date,dataset))}))
app.get('/api/pm-site/detail',asyncHandler(async(req,res)=>{const data=await preventiveSourceData(req.query,{includePunchlist:true}),pm=data.pm?.find(row=>row.maintenance_kind==='site'&&workOrderKey(row)===req.query.id);if(!pm)throw new HttpError(404,'Pekerjaan PM Site tidak ditemukan.');res.json(analyzeSite(pm,data))}))
app.put('/api/pm-site/evaluation',asyncHandler(async(req,res)=>{const data=await preventiveSourceData(req.body,{includePunchlist:true}),pm=data.pm?.find(row=>row.maintenance_kind==='site'&&workOrderKey(row)===req.body.id);if(!pm)throw new HttpError(404,'Pekerjaan PM Site tidak ditemukan.');res.json(await saveEvaluation(pm,req.body))}))

app.get('/api/runs/:id/export.xlsx',asyncHandler(async(req,res)=>{
  const dataset=await loadDataset(RUNS_DIR,req.params.id),selected=dataset.nops.filter(item=>(!req.query.region||item.region===req.query.region)&&(!req.query.nop||item.name===req.query.nop)&&(!req.query.category||item.values.category===req.query.category)),names=new Set(selected.map(x=>x.name))
  const values={},strings={},dates={},hidden=new Set(),headers=[],date=new Date(`${dataset.date}T00:00:00Z`)
  for(const nop of NOP_ORDER){const col=BOOK1_START_COLUMNS[nop];hidden.add(col+1);hidden.add(col+2);if(!names.has(nop))hidden.add(col)}
  for(const item of selected){const column=numberToColumn(BOOK1_START_COLUMNS[item.name]);dates[`${column}3`]=date;for(const row of ROW_DEFINITIONS){const ref=`${column}${row.book1_row}`;if(row.type==='category')strings[ref]=item.values[row.key]||'';else values[ref]=item.values[row.key]}}
  for(const [region,nops] of Object.entries(REGION_NOPS)){const visible=nops.filter(x=>names.has(x));if(visible.length)headers.push([region,numberToColumn(BOOK1_START_COLUMNS[visible[0]]),numberToColumn(BOOK1_START_COLUMNS[visible.at(-1)])])}
  const filter=String(req.query.nop||req.query.region||req.query.category||'all-nop').toLowerCase().replace(/_/g,' ').trim().replace(/\s+/g,'-'),filename=`kpi-${dataset.date}-${filter}.xlsx`,buffer=await patchTemplate({templatePath:TEMPLATE_PATH,values,strings,dates,hiddenColumns:hidden,regionHeaders:headers});res.set({'content-type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','content-disposition':`attachment; filename="${filename}"`});res.send(buffer)
}))

app.get('/api/runs/:id/mttr-boosting/export.xlsx',asyncHandler(async(req,res)=>{
  const dataset=await loadDataset(RUNS_DIR,req.params.id),period=boostingPeriod(req.query,dataset.date),range=boostingRange(req.query),sourceSnapshot=await snapshotForRange(period,range),data=withinRange(sourceSnapshot.data,range)
  const selected=dataset.nops.filter(item=>(!req.query.region||item.region===req.query.region)&&(!req.query.nop||item.name===req.query.nop)),names=selected.map(item=>item.name)
  const b13Rows=combinedKpiB13Rows(data).filter(row=>inDateRange(row.occurred_at,range)),summaries=mergeTicketSummaries(names,deriveTicketMttrByNop(data,names),buildKpiB13Summaries(b13Rows,names),period)
  const workbook=buildBoostingWorkbook(dataset,selected,summaries,{period:range?`${range.from} s.d. ${range.to}`:period,region:req.query.region||'',nop:req.query.nop||''}),buffer=await workbook.xlsx.writeBuffer()
  const scope=String(req.query.nop||req.query.region||'semua-nop').replace(/[^A-Za-z0-9_-]+/g,'-')
  res.set({'content-type':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','content-disposition':`attachment; filename="Peningkatan-KPI-B-${range?range.from+'_'+range.to:period}-${scope}.xlsx"`});res.send(Buffer.from(buffer))
}))

class HttpError extends Error{constructor(status,message){super(message);this.status=status}}
function assertXlsx(file){if(!file||!file.originalname?.toLowerCase().endsWith('.xlsx'))throw new HttpError(400,'File harus berformat .xlsx')}
function assertCsv(file){if(!file||!file.originalname?.toLowerCase().endsWith('.csv'))throw new HttpError(400,'File harus berformat .csv')}
function assertEvidenceImage(file){
  const isPng=file?.mimetype==='image/png'&&file.buffer?.subarray(0,8).equals(Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a]))
  const isJpeg=file?.mimetype==='image/jpeg'&&file.buffer?.subarray(0,3).equals(Buffer.from([0xff,0xd8,0xff]))
  if(!isPng&&!isJpeg)throw new HttpError(422,'Evidence harus berupa foto .jpg, .jpeg, atau .png yang valid.')
}
function assertDate(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(value||''))||Number.isNaN(Date.parse(`${value}T00:00:00Z`)))throw new HttpError(400,'Tanggal upload tidak valid.')}
// Filter mingguan opsional: date_from/date_to (YYYY-MM-DD) membatasi ticket KPIData B.1-B.3
// dan Ticket SWFM menurut tanggal kejadian (occurred_at). Tanpa keduanya = satu bulan penuh.
function boostingRange(query){
  const from=String(query.date_from||'').slice(0,10),to=String(query.date_to||'').slice(0,10),ok=v=>/^\d{4}-\d{2}-\d{2}$/.test(v)
  if(!from&&!to)return null
  if(!ok(from)||!ok(to)||from>to)throw new HttpError(400,'date_from/date_to harus berformat YYYY-MM-DD dan berurutan.')
  return {from,to}
}
const inDateRange=(value,range)=>{if(!range)return true;const d=String(value||'').slice(0,10);return d>=range.from&&d<=range.to}
// Snapshot file disimpan per bulan upload; data closing suatu bulan biasanya ada di upload
// bulan berikutnya. Untuk filter mingguan, pakai snapshot pertama yang memuat ticket pada
// rentang tersebut (bulan setelah akhir rentang, bulan akhir, lalu bulan awal).
async function snapshotForRange(period,range){
  if(!range)return siteDataForUploadMonth(period)
  const months=[...new Set([nextMonth(range.to.slice(0,7)),range.to.slice(0,7),nextMonth(range.from.slice(0,7)),range.from.slice(0,7)])]
  let fallback=null
  for(const month of months){
    const snapshot=await siteDataForUploadMonth(month),data=snapshot.data||{}
    const hits=(data.swfm||[]).some(row=>inDateRange(row.occurred_at,range))||combinedKpiB13Rows(data).some(row=>inDateRange(row.occurred_at,range))
    if(hits)return snapshot
    fallback??=snapshot
  }
  return fallback
}
const withinRange=(data,range)=>range?{...data,swfm:(data.swfm||[]).filter(row=>inDateRange(row.occurred_at,range))}:data
function boostingPeriod(query,fallbackDate){
  const year=String(query.year||String(fallbackDate||'').slice(0,4)).trim(),month=String(query.month||String(fallbackDate||'').slice(5,7)).trim().padStart(2,'0'),period=`${year}-${month}`
  if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(period))throw new HttpError(400,'Bulan Peningkatan KPI harus berformat YYYY-MM.')
  return period
}
function buildPreventiveProgressWorkbook(payload,query){
  const workbook=new ExcelJS.Workbook(),summary=workbook.addWorksheet('Ringkasan PM'),progress=workbook.addWorksheet('Progress per NOP'),period=`${payload.period_start||'-'} s.d. ${payload.period_end||'-'}`
  summary.columns=[{width:28},{width:24}]
  summary.addRow(['RINGKASAN PREVENTIVE MANAGEMENT','']);summary.mergeCells('A1:B1')
  summary.addRows([['Periode',period],['Regional',query.regional||'Semua Regional'],['NOP',query.nop||'Semua NOP'],['Status PM',query.status||'Semua Status'],['Jenis PM',query.maintenance_type||'PM Site & Genset'],[],['Plan Site',payload.plan],['Closed',payload.approved],['Submitted',payload.submitted],['Belum Submit',payload.pending]])
  const statusColumns=[['new','New'],['assigned','Assigned'],['in_progress','In Progress'],['submitted','Submitted'],['closed','Closed'],['waiting_approval','Waiting Approval'],['waiting_approval_amnesty','Waiting Approval Amnesty'],['rejected','Rejected'],['take_out','Take Out']],headers=['Regional','NOP','Plan Site','Closed','Submitted','Belum Submitted',...statusColumns.map(([,label])=>label)]
  progress.columns=headers.map((header,index)=>({header,key:`c${index}`,width:index<2?24:16}))
  for(const item of payload.nop_summary||[])progress.addRow([item.regional||'Belum ditentukan',item.nop,item.plan,item.approved,item.submitted,item.pending,...statusColumns.map(([key])=>item.progress_statuses?.[key]||0)])
  for(const sheet of [summary,progress]){sheet.views=[{state:'frozen',ySplit:sheet===progress?1:1}];sheet.getRow(1).font={bold:true,color:{argb:'FFFFFFFF'},size:12};sheet.getRow(1).fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF173E68'}};sheet.getRow(1).alignment={vertical:'middle'};sheet.getRow(1).height=24;sheet.eachRow((row,rowNumber)=>{row.eachCell(cell=>{cell.border={bottom:{style:'thin',color:{argb:'FFD8E0EA'}}};if(rowNumber>1)cell.alignment={vertical:'middle'}})})}
  progress.autoFilter={from:'A1',to:{row:Math.max(progress.rowCount,1),column:headers.length}}
  return workbook
}
function asyncHandler(fn){return(req,res,next)=>databaseReady.then(()=>fn(req,res,next)).catch(next)}
function numberToColumn(number){let result='';while(number){number--;result=String.fromCharCode(65+number%26)+result;number=Math.floor(number/26)}return result}
// Ticket SWFM komponen B_1 untuk slide MTTR (dengan occurred_at per ticket).
export function swfmB1Items(data){
  const items=[]
  for(const [,components] of collectSwfmTicketBuckets(data,NOP_ORDER))for(const list of Object.values(components.B_1))items.push(...list)
  return items
}
export function deriveTicketMttrByNop(data,nopNames,period=null){
  const buckets=collectSwfmTicketBuckets(data,nopNames,period),componentKeys=Object.keys(MTTR_TARGETS_BY_COMPONENT)
  return Object.fromEntries([...buckets].map(([nop,components])=>{
    const componentMetrics=Object.fromEntries(componentKeys.map(component=>[component,buildMttrMetrics(components[component],MTTR_TARGETS_BY_COMPONENT[component])]))
    const metrics=componentMetrics.B_1
    const source_rows=Object.values(components).flatMap(Object.values).reduce((sum,items)=>sum+items.length,0)
    return [nop,{nop,metrics,components:componentMetrics,source:'Ticket SWFM',source_rows,period}]
  }))
}
function collectSwfmTicketBuckets(data,nopNames,period=null){
  const canonical=new Map(nopNames.map(name=>[normalizeNopKey(name),name])),siteNop=new Map((data.master||[]).map(row=>[String(row.site_id||'').trim().toUpperCase(),row.nop]))
  const componentKeys=['B_1','B_2.1','B_2.2','B_2.3','B_3']
  const blank=()=>Object.fromEntries(componentKeys.map(component=>[component,Object.fromEntries(Object.keys(MTTR_TARGETS_BY_COMPONENT[component]).map(severity=>[severity,[]]))]))
  const buckets=new Map(),seen=new Set()
  for(const row of data.swfm||[]){
    const excluded=String(row.excluded||'').trim().toUpperCase();if(excluded!=='NO')continue
    if(period&&String(row.occurred_at||'').slice(0,7)!==period)continue
    const ticket=String(row.ticket_no||'').trim(),site=String(row.site_id||'').trim().toUpperCase(),identity=ticket.toUpperCase();if(!ticket||seen.has(identity))continue
    const nop=canonical.get(normalizeNopKey(row.nop||siteNop.get(site)));if(!nop)continue
    const severity=normalizeTicketSeverity(row.severity);if(!severity)continue
    const start=Date.parse(row.occurred_at||''),end=Date.parse(row.site_cleared_at||row.closed_at||'')
    let minutes=Number.isFinite(start)&&Number.isFinite(end)&&end>=start?(end-start)/60000:NaN
    if(!Number.isFinite(minutes)||minutes<0)minutes=row.duration_minutes===null||row.duration_minutes===undefined||row.duration_minutes===''?NaN:Number(row.duration_minutes)
    if(!Number.isFinite(minutes)||minutes<0)continue
    seen.add(identity)
    if(!buckets.has(nop))buckets.set(nop,blank())
    const item={mttr_hours:minutes/60,occurred_at:row.occurred_at||'',ticket_number:ticket,inap_no:String(row.parent_ticket||'').trim(),site:row.site_id||'',site_name:row.site_name||'',nop,severity,fault_level:row.fault_level||'',root_cause_category:row.rc_category||'',root_cause_1:row.rc1||'',root_cause_2:row.rc2||'',pic:row.pic||'',source_row:row.source_row}
    for(const component of ticketComponents(row)){const bucket=buckets.get(nop)[component][severity];if(bucket)bucket.push(item)}
  }
  return buckets
}
export function mergeTicketSummaries(nopNames,swfmSummaries,kpiSummaries,period){
  const result={}
  for(const nop of nopNames){
    const swfm=swfmSummaries[nop],kpi=kpiSummaries[nop]
    if(!swfm&&!kpi)continue
    const components={}
    const component_sources={}
    for(const [code,targets] of Object.entries(MTTR_TARGETS_BY_COMPONENT)){
      const kpiMetrics=kpi?.components?.[code]||[],swfmMetrics=swfm?.components?.[code]||[]
      // Source priority berlaku untuk satu komponen secara utuh. Jika KPIData
      // memiliki ticket pada B.x, seluruh severity B.x berasal dari KPIData;
      // SWFM hanya dipakai bila komponen KPIData tersebut benar-benar kosong.
      const source=kpiMetrics.some(item=>Number(item.tickets)>0)?'KPIData B.1-B.3':swfmMetrics.some(item=>Number(item.tickets)>0)?'Ticket SWFM fallback':'Tidak Ada Data'
      const metrics=source==='KPIData B.1-B.3'?kpiMetrics:source==='Ticket SWFM fallback'?swfmMetrics:buildMttrMetrics({},targets)
      component_sources[code]=source
      components[code]=metrics.map(item=>({...item,source}))
    }
    const source_rows=Object.values(components).flat().reduce((sum,item)=>sum+Number(item.tickets||0),0)
    result[nop]={nop,components,component_sources,metrics:components.B_1,source:'KPIData B.1-B.3 (primary), Ticket SWFM (fallback)',source_rows,period}
  }
  return result
}
function buildBoostingDebug(summaries){
  return Object.values(summaries).flatMap(summary=>Object.entries(summary.components||{}).flatMap(([component,metrics])=>metrics.map(metric=>({
    nop:summary.nop,period:summary.period,component,source:metric.source||summary.component_sources?.[component]||'Tidak Ada Data',severity:metric.severity,totalTickets:Number(metric.tickets)||0,currentP90:metric.currentP90,target:metric.target,ticketNeeded:metric.ticketNeeded,projectedP90:metric.projectedP90
  }))))
}
function withoutSimulationRows(summaries){
  return Object.fromEntries(Object.entries(summaries).map(([nop,summary])=>[nop,{...summary,components:Object.fromEntries(Object.entries(summary.components||{}).map(([component,metrics])=>[component,metrics.map(({candidates,candidateTickets,...metric})=>metric)]))}]))
}
function normalizeNopKey(value){return String(value||'').toUpperCase().replace(/^NOP\s+/,'').replace(/[^A-Z0-9]/g,'')}
function combinedKpiB13Rows(data){
  const sources=['kpi_b13_r01','kpi_b13_r02','kpi_b13_r10','kpi_b13'],seen=new Set(),rows=[]
  for(const source of sources)for(const row of data[source]||[]){const identity=[row.nop,row.component,row.severity,row.ticket_number,row.source_row,row.period].join('|');if(seen.has(identity))continue;seen.add(identity);rows.push(row)}
  return rows
}
function buildBoostingWorkbook(dataset,selected,summaries,filter){
  const labels={B_1:'Restoration Impact Service Incident Alarm','B_2.1':'Restoration Potential Impact Service Non Incident Alarm Enva','B_2.2':'Restoration Impact Service Non Incident Alarm Controller','B_2.3':'Restoration Impact Service Non Incident Alarm Impact Service Alarm',B_3:'Restoration Impact Service Degraded Service (P2 & P3) & Others Alarm'}
  const weights=Object.fromEntries((dataset.rows||[]).map(row=>[row.key,Number(row.weight)||0])),book=new ExcelJS.Workbook(),summary=book.addWorksheet('Ringkasan Capture',{views:[{state:'frozen',ySplit:5}]}),sheet=book.addWorksheet('Detail MTTR',{views:[{state:'frozen',ySplit:5}]})
  summary.pageSetup={orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,margins:{left:.25,right:.25,top:.4,bottom:.4,header:.15,footer:.15}}
  summary.mergeCells('A1:H1');summary.getCell('A1').value='RINGKASAN PENINGKATAN KPI B.1 - B.3';summary.getCell('A1').font={name:'Arial',size:16,bold:true,color:{argb:'FFFFFFFF'}};summary.getCell('A1').fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF173E68'}};summary.getCell('A1').alignment={horizontal:'center',vertical:'middle'};summary.getRow(1).height=30
  summary.mergeCells('A2:H2');summary.getCell('A2').value=`Periode ${filter.period} | Regional ${filter.region||'Semua Regional'} | NOP ${filter.nop||'Semua NOP'}`;summary.getCell('A2').font={name:'Arial',size:10,bold:true,color:{argb:'FF42536A'}};summary.getCell('A2').alignment={horizontal:'center'}
  summary.mergeCells('A3:H3');summary.getCell('A3').value='Ticket menuju 100% adalah total estimasi ticket prioritas agar seluruh severity yang terdeteksi mencapai target MTTR P90. Hasil ini mendukung pencapaian bobot maksimal, tetapi bukan konversi langsung ticket menjadi poin.';summary.getCell('A3').font={name:'Arial',size:9,italic:true,color:{argb:'FF64758A'}};summary.getCell('A3').alignment={wrapText:true,vertical:'middle'};summary.getRow(3).height=31
  summary.addRow([]);const summaryHeader=summary.addRow(['Regional','NOP','Point B','Nama Point KPI','Point Saat Ini','Bobot Maksimal (100%)','Ticket Menuju 100%','Penjelasan'])
  summaryHeader.height=31;summaryHeader.eachCell(cell=>{cell.font={name:'Arial',size:9,bold:true,color:{argb:'FFFFFFFF'}};cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF294D78'}};cell.alignment={horizontal:'center',vertical:'middle',wrapText:true};cell.border={top:{style:'thin',color:{argb:'FF102C4D'}},left:{style:'thin',color:{argb:'FF102C4D'}},bottom:{style:'thin',color:{argb:'FF102C4D'}},right:{style:'thin',color:{argb:'FF102C4D'}}}})
  sheet.pageSetup={orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,margins:{left:.25,right:.25,top:.4,bottom:.4,header:.15,footer:.15}}
  sheet.mergeCells('A1:L1');sheet.getCell('A1').value='EVALUASI KPI TICKETING ACTIVITY & ALARM HANDLING B.1 - B.3';sheet.getCell('A1').font={name:'Arial',size:16,bold:true,color:{argb:'FFFFFFFF'}};sheet.getCell('A1').fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF173E68'}};sheet.getCell('A1').alignment={horizontal:'center',vertical:'middle'};sheet.getRow(1).height=30
  sheet.mergeCells('A2:L2');sheet.getCell('A2').value=`Periode ${filter.period} | Regional ${filter.region||'Semua Regional'} | NOP ${filter.nop||'Semua NOP'}`;sheet.getCell('A2').font={name:'Arial',size:10,bold:true,color:{argb:'FF42536A'}};sheet.getCell('A2').alignment={horizontal:'center'}
  sheet.mergeCells('A3:L3');sheet.getCell('A3').value='Ticket menuju 100% adalah estimasi ticket prioritas yang perlu diperbaiki agar MTTR P90 mencapai target severity. Nilai ini mendukung pencapaian bobot maksimal komponen, tetapi bukan konversi langsung satu ticket menjadi satu poin.';sheet.getCell('A3').font={name:'Arial',size:9,italic:true,color:{argb:'FF64758A'}};sheet.getCell('A3').alignment={wrapText:true,vertical:'middle'};sheet.getRow(3).height=31
  const headers=['Regional','NOP','Point B','Nama Point KPI','Bobot Maksimal','Point Saat Ini','Gap ke 100%','Severity','MTTR P90 Saat Ini','Target MTTR P90','Ticket Menuju 100%','Penjelasan']
  sheet.addRow([]);const header=sheet.addRow(headers);header.height=31
  header.eachCell(cell=>{cell.font={name:'Arial',size:9,bold:true,color:{argb:'FFFFFFFF'}};cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF294D78'}};cell.alignment={horizontal:'center',vertical:'middle',wrapText:true};cell.border={top:{style:'thin',color:{argb:'FF102C4D'}},left:{style:'thin',color:{argb:'FF102C4D'}},bottom:{style:'thin',color:{argb:'FF102C4D'}},right:{style:'thin',color:{argb:'FF102C4D'}}}})
  for(const item of selected)for(const code of Object.keys(MTTR_TARGETS_BY_COMPONENT)){
    const metrics=summaries[item.name]?.components?.[code]||[],weight=weights[code]||0,current=Number(item.values?.[code]),gap=Number.isFinite(current)?Math.max(0,weight-current):null
    const detected=metrics.filter(metric=>Number(metric.tickets)>0),totalNeeded=detected.reduce((sum,metric)=>sum+(Number(metric.needed)||0),0),needDetail=detected.filter(metric=>Number(metric.needed)>0).map(metric=>`${metric.severity}: ${metric.needed} ticket`).join('; '),summaryExplanation=!detected.length?'Belum ada ticket yang terdeteksi pada periode ini.':totalNeeded?`Prioritas per severity: ${needDetail}. Target operasionalnya adalah MTTR P90 setiap severity mencapai batas yang ditetapkan.`:'Seluruh severity yang terdeteksi sudah mencapai target MTTR P90; tidak membutuhkan ticket tambahan.'
    summary.addRow([item.region,item.name,code.replace('_','.'),labels[code],Number.isFinite(current)?current:null,weight,totalNeeded,summaryExplanation])
    for(const metric of metrics){const tickets=Number(metric.tickets)||0,needed=tickets?Number(metric.needed)||0:null,currentP90=Number(metric.achievement),target=Number(metric.target),projected=Number(metric.simulated);const explanation=!tickets?'Tidak ada ticket terdeteksi untuk severity dan periode ini.':needed===0?`MTTR P90 ${formatExportNumber(currentP90)} jam sudah memenuhi target ${formatExportNumber(target)} jam; tidak membutuhkan ticket tambahan.`:`Prioritaskan ${needed} ticket dengan MTTR tertinggi. Estimasi P90 turun dari ${formatExportNumber(currentP90)} menjadi ${formatExportNumber(projected)} jam untuk mencapai target ${formatExportNumber(target)} jam.`;sheet.addRow([item.region,item.name,code.replace('_','.'),labels[code],weight,Number.isFinite(current)?current:null,gap,metric.severity,Number.isFinite(currentP90)?currentP90:null,target,needed,explanation])}
  }
  summary.columns=[{width:18},{width:23},{width:10},{width:52},{width:16},{width:19},{width:20},{width:72}];summary.autoFilter={from:{row:5,column:1},to:{row:5,column:8}}
  for(let row=6;row<=summary.rowCount;row++){const record=summary.getRow(row);record.height=36;record.eachCell((cell,column)=>{cell.font={name:'Arial',size:9,bold:[1,2,3,5,7].includes(column)};cell.alignment={vertical:'middle',horizontal:[5,6,7].includes(column)?'center':'left',wrapText:[4,8].includes(column)};cell.border={bottom:{style:'thin',color:{argb:'FFD7DFE8'}},right:{style:'thin',color:{argb:'FFD7DFE8'}}};if(row%2===0)cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFF5F8FB'}}});for(const column of [5,6])record.getCell(column).numFmt='0.00'}
  sheet.columns=[{width:18},{width:23},{width:10},{width:54},{width:16},{width:15},{width:15},{width:13},{width:19},{width:18},{width:20},{width:72}]
  sheet.autoFilter={from:{row:5,column:1},to:{row:5,column:12}}
  for(let row=6;row<=sheet.rowCount;row++){const record=sheet.getRow(row);record.height=34;record.eachCell((cell,column)=>{cell.font={name:'Arial',size:9,bold:[1,2,3,6,11].includes(column)};cell.alignment={vertical:'middle',horizontal:[5,6,7,9,10,11].includes(column)?'center':'left',wrapText:[4,12].includes(column)};cell.border={bottom:{style:'thin',color:{argb:'FFD7DFE8'}},right:{style:'thin',color:{argb:'FFD7DFE8'}}};if(row%2===0)cell.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFF5F8FB'}}});for(const column of [5,6,7,9,10])record.getCell(column).numFmt='0.00'}
  return book
}
function formatExportNumber(value){return Number.isFinite(Number(value))?Number(value).toLocaleString('id-ID',{minimumFractionDigits:2,maximumFractionDigits:2}):'-'}
function normalizeTicketSeverity(value){
  const severity=String(value||'').trim().toUpperCase().replace(/[\s_-]+/g,' ')
  if(severity==='HIGH')return 'MAJOR'
  if(severity==='MEDIUM')return 'MINOR'
  return ['CRITICAL','MAJOR','MINOR','LOW','VERY LOW'].includes(severity)?severity:null
}
export function ticketComponents(row){
  const type=String(row.ticket_type||'').trim().toUpperCase(),fault=String(row.fault_level||'').trim().toUpperCase().replace(/\s+/g,' ')
  if(type.includes('INCIDENT'))return ['B_1']
  if(!type.includes('EVENT'))return []
  if(fault.includes('ENVA'))return ['B_2.1']
  if(fault.includes('CONTROLLER')&&/\bP[12]\b/.test(fault))return ['B_2.2']
  if(/\bP2\b|\bP3\b/.test(fault)||['L2 CONFIGURATION','L2 LICENSE','VANDALISM'].includes(fault))return ['B_3']
  if(/\bP1\b/.test(fault))return ['B_2.3']
  return []
}
app.use((error,_req,res,_next)=>{if(error?.code==='LIMIT_FILE_SIZE'){res.status(413).json({detail:'Ukuran file melebihi batas upload.'});return}const status=error.status||(error instanceof ValidationError?422:/belum dikonfigurasi|Database|Gemini|connect|fetch/i.test(error.message)?503:500);if(status>=500)console.error(error);res.status(status).json({detail:error.message||'Terjadi kesalahan pada server.'})})

const databaseReady=fs.mkdir(RUNS_DIR,{recursive:true})
  .then(()=>initDb(SERVER_DIR))
databaseReady.catch(error=>console.warn(`Database startup gagal: ${error.message}`))

export default app
