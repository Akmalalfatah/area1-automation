// Native Excel charts for ExcelJS workbooks. ExcelJS cannot write charts, so the
// finished .xlsx is unzipped and DrawingML chart parts are added to one sheet.
// Every series points at cells in the workbook, so the charts stay linked to the
// table data: editing a cell in Excel updates the chart.
import {unzipSync,zipSync,strFromU8,strToU8} from 'fflate'

const NS_C='http://schemas.openxmlformats.org/drawingml/2006/chart'
const NS_A='http://schemas.openxmlformats.org/drawingml/2006/main'
const NS_R='http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const REL_DRAWING='http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing'
const REL_CHART='http://schemas.openxmlformats.org/officeDocument/2006/relationships/chart'
const esc=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')
const ref=(sheet,col,from,to=from)=>`'${sheet.replace(/'/g,"''")}'!$${col}$${from}${to===from?'':`:$${col}$${to}`}`

const fill=(hex,alpha=1)=>`<a:solidFill><a:srgbClr val="${hex.replace('#','')}">${alpha<1?`<a:alpha val="${Math.round(alpha*100000)}"/>`:''}</a:srgbClr></a:solidFill>`
const text=(size,bold,color='1E2B3C')=>`<c:txPr><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="${size}" b="${bold?1:0}">${fill(color)}</a:defRPr></a:pPr><a:endParaRPr lang="id-ID"/></a:p></c:txPr>`
const strCache=values=>`<c:strCache><c:ptCount val="${values.length}"/>${values.map((v,i)=>`<c:pt idx="${i}"><c:v>${esc(v)}</c:v></c:pt>`).join('')}</c:strCache>`
const numCache=(values,format)=>`<c:numCache><c:formatCode>${esc(format)}</c:formatCode><c:ptCount val="${values.length}"/>${values.map((v,i)=>`<c:pt idx="${i}"><c:v>${Number(v)||0}</c:v></c:pt>`).join('')}</c:numCache>`
const labels=format=>`<c:dLbls><c:numFmt formatCode="${esc(format)}" sourceLinked="0"/><c:spPr><a:noFill/><a:ln><a:noFill/></a:ln></c:spPr>${text(1000,true)}<c:showLegendKey val="0"/><c:showVal val="1"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="0"/><c:showBubbleSize val="0"/></c:dLbls>`
// Label per batang dengan teks sendiri (mis. "Cukup · 1.95"), di dalam ujung batang
// (labelPos 'outEnd' untuk batang yang terlalu pendek).
const pointLabels=(points,format)=>`<c:dLbls>${points.map((p,k)=>`<c:dLbl><c:idx val="${k}"/><c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="1000" b="1"/></a:pPr><a:r><a:rPr lang="id-ID" sz="1000" b="1">${fill(p.labelColor||'1E2B3C')}</a:rPr><a:t>${esc(p.label)}</a:t></a:r></a:p></c:rich></c:tx><c:spPr><a:noFill/><a:ln><a:noFill/></a:ln></c:spPr><c:dLblPos val="${p.labelPos||'inEnd'}"/><c:showLegendKey val="0"/><c:showVal val="1"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="0"/><c:showBubbleSize val="0"/></c:dLbl>`).join('')}<c:numFmt formatCode="${esc(format)}" sourceLinked="0"/><c:spPr><a:noFill/><a:ln><a:noFill/></a:ln></c:spPr>${text(1000,true)}<c:dLblPos val="inEnd"/><c:showLegendKey val="0"/><c:showVal val="1"/><c:showCatName val="0"/><c:showSerName val="0"/><c:showPercent val="0"/><c:showBubbleSize val="0"/></c:dLbls>`
// Kategori dua tingkat (mis. Regional › NOP): groups berisi label luar di baris awal tiap kelompok.
const categoryXml=(sheet,cat)=>cat.groupCol?`<c:cat><c:multiLvlStrRef><c:f>'${sheet.replace(/'/g,"''")}'!$${cat.groupCol}$${cat.from}:$${cat.col}$${cat.to}</c:f><c:multiLvlStrCache><c:ptCount val="${cat.values.length}"/><c:lvl>${cat.values.map((v,i)=>`<c:pt idx="${i}"><c:v>${esc(v)}</c:v></c:pt>`).join('')}</c:lvl><c:lvl>${cat.groups.map((v,i)=>v?`<c:pt idx="${i}"><c:v>${esc(v)}</c:v></c:pt>`:'').join('')}</c:lvl></c:multiLvlStrCache></c:multiLvlStrRef></c:cat>`:`<c:cat><c:strRef><c:f>${ref(sheet,cat.col,cat.from,cat.to)}</c:f>${strCache(cat.values)}</c:strRef></c:cat>`
const title=value=>`<c:title><c:tx><c:rich><a:bodyPr/><a:lstStyle/><a:p><a:pPr><a:defRPr sz="1400" b="1"/></a:pPr><a:r><a:rPr lang="id-ID" sz="1400" b="1">${fill('17365D')}</a:rPr><a:t>${esc(value)}</a:t></a:r></a:p></c:rich></c:tx><c:overlay val="0"/></c:title>`

// spec: {title, sheet, direction:'col'|'bar', categories:{col,from,to,values},
//        series:[{name,nameCell:{col,row},col,values,color,alpha,points:[{color,alpha}]}],
//        format, max, reverse, legend}
export function barChartXml(spec){
  const {sheet,categories:cat,format='General'}=spec,bar=spec.direction==='bar'
  const series=spec.series.map((s,i)=>`<c:ser><c:idx val="${i}"/><c:order val="${i}"/><c:tx><c:strRef><c:f>${ref(sheet,s.nameCell.col,s.nameCell.row)}</c:f>${strCache([s.name])}</c:strRef></c:tx><c:spPr>${fill(s.color,s.alpha??1)}</c:spPr><c:invertIfNegative val="0"/>${(s.points||[]).map((p,k)=>!p.color?'':`<c:dPt><c:idx val="${k}"/><c:invertIfNegative val="0"/><c:bubble3D val="0"/><c:spPr>${fill(p.color,p.alpha??1)}</c:spPr></c:dPt>`).join('')}${s.points?.some(p=>p.label)?pointLabels(s.points,format):labels(format)}${categoryXml(sheet,cat)}<c:val><c:numRef><c:f>${ref(sheet,s.col,cat.from,cat.to)}</c:f>${numCache(s.values,format)}</c:numRef></c:val></c:ser>`).join('')
  const grid=`<c:majorGridlines><c:spPr><a:ln w="6350">${fill('E6ECF3')}</a:ln></c:spPr></c:majorGridlines>`
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<c:chartSpace xmlns:c="${NS_C}" xmlns:a="${NS_A}" xmlns:r="${NS_R}"><c:roundedCorners val="0"/><c:chart>${title(spec.title)}<c:autoTitleDeleted val="0"/><c:plotArea><c:layout/><c:barChart><c:barDir val="${bar?'bar':'col'}"/><c:grouping val="clustered"/><c:varyColors val="0"/>${series}<c:gapWidth val="${bar?50:70}"/><c:overlap val="-8"/><c:axId val="501"/><c:axId val="502"/></c:barChart><c:catAx><c:axId val="501"/><c:scaling><c:orientation val="${spec.reverse?'maxMin':'minMax'}"/></c:scaling><c:delete val="0"/><c:axPos val="${bar?'l':'b'}"/><c:numFmt formatCode="General" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln w="9525">${fill('C9D3DF')}</a:ln></c:spPr>${text(1000,true,'17365D')}<c:crossAx val="502"/><c:crosses val="autoZero"/><c:auto val="1"/><c:lblAlgn val="ctr"/><c:lblOffset val="100"/><c:noMultiLvlLbl val="0"/></c:catAx><c:valAx><c:axId val="502"/><c:scaling><c:orientation val="minMax"/>${spec.max!=null?`<c:max val="${spec.max}"/>`:''}<c:min val="0"/></c:scaling><c:delete val="0"/><c:axPos val="${bar?'b':'l'}"/>${grid}<c:numFmt formatCode="${esc(format)}" sourceLinked="0"/><c:majorTickMark val="none"/><c:minorTickMark val="none"/><c:tickLblPos val="nextTo"/><c:spPr><a:ln><a:noFill/></a:ln></c:spPr>${text(900,false,'62748A')}<c:crossAx val="501"/><c:crosses val="${spec.reverse?'max':'autoZero'}"/><c:crossBetween val="between"/></c:valAx><c:spPr><a:noFill/></c:spPr></c:plotArea>${spec.legend?`<c:legend><c:legendPos val="b"/><c:overlay val="0"/>${text(1000,false)}</c:legend>`:''}<c:plotVisOnly val="1"/><c:dispBlanksAs val="gap"/></c:chart><c:spPr>${fill('FFFFFF')}<a:ln w="9525">${fill('D5DFEB')}</a:ln></c:spPr></c:chartSpace>`
}

// charts: [{xml, from:{col,row}, to:{col,row}}] with zero-based cell anchors.
export function addChartsToXlsx(buffer,sheetName,charts){
  if(!charts.length)return Buffer.from(buffer)
  const files=unzipSync(new Uint8Array(buffer)),read=name=>files[name]?strFromU8(files[name]):null,write=(name,value)=>{files[name]=strToU8(value)}
  const workbook=read('xl/workbook.xml'),wbRels=read('xl/_rels/workbook.xml.rels')
  const rid=[...workbook.matchAll(/<sheet\b[^>]*>/g)].map(m=>m[0]).find(tag=>tag.includes(`name="${esc(sheetName)}"`))?.match(/r:id="([^"]+)"/)?.[1]
  const target=rid&&[...wbRels.matchAll(/<Relationship\b[^>]*>/g)].map(m=>m[0]).find(tag=>tag.includes(`Id="${rid}"`))?.match(/Target="([^"]+)"/)?.[1]
  if(!target)throw new Error(`Sheet ${sheetName} tidak ditemukan untuk grafik.`)
  const sheetPath='xl/'+target.replace(/^\/?xl\//,''),sheetFile=sheetPath.split('/').pop(),relsPath=`xl/worksheets/_rels/${sheetFile}.rels`
  const used=n=>Object.keys(files).some(f=>f===n)
  let d=1;while(used(`xl/drawings/drawing${d}.xml`))d++
  let firstChart=1;while(used(`xl/charts/chart${firstChart}.xml`))firstChart++
  const drawingName=`drawing${d}.xml`
  const anchors=charts.map((chart,i)=>{const n=firstChart+i;write(`xl/charts/chart${n}.xml`,chart.xml)
    return `<xdr:twoCellAnchor editAs="oneCell"><xdr:from><xdr:col>${chart.from.col}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${chart.from.row}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:from><xdr:to><xdr:col>${chart.to.col}</xdr:col><xdr:colOff>0</xdr:colOff><xdr:row>${chart.to.row}</xdr:row><xdr:rowOff>0</xdr:rowOff></xdr:to><xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="${i+2}" name="Infografis ${i+1}"/><xdr:cNvGraphicFramePr/></xdr:nvGraphicFramePr><xdr:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/></xdr:xfrm><a:graphic><a:graphicData uri="${NS_C}"><c:chart xmlns:c="${NS_C}" xmlns:r="${NS_R}" r:id="rIdChart${i+1}"/></a:graphicData></a:graphic></xdr:graphicFrame><xdr:clientData/></xdr:twoCellAnchor>`})
  write(`xl/drawings/${drawingName}`,`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="${NS_A}">${anchors.join('')}</xdr:wsDr>`)
  write(`xl/drawings/_rels/${drawingName}.rels`,`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${charts.map((_,i)=>`<Relationship Id="rIdChart${i+1}" Type="${REL_CHART}" Target="../charts/chart${firstChart+i}.xml"/>`).join('')}</Relationships>`)
  const drawingRel=`<Relationship Id="rIdInfografisDrawing" Type="${REL_DRAWING}" Target="../drawings/${drawingName}"/>`
  const rels=read(relsPath)
  write(relsPath,rels?rels.replace('</Relationships>',drawingRel+'</Relationships>'):`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${drawingRel}</Relationships>`)
  // <drawing> must come before legacyDrawing/tableParts/extLst in a worksheet.
  let sheet=read(sheetPath);const tag=`<drawing r:id="rIdInfografisDrawing"/>`
  if(!/xmlns:r=/.test(sheet.slice(0,sheet.indexOf('>',sheet.indexOf('<worksheet')))))sheet=sheet.replace('<worksheet',`<worksheet xmlns:r="${NS_R}"`)
  const before=['<legacyDrawing','<legacyDrawingHF','<picture','<oleObjects','<controls','<webPublishItems','<tableParts','<extLst','</worksheet>'].map(s=>sheet.indexOf(s)).filter(i=>i>=0)
  const at=Math.min(...before);sheet=sheet.slice(0,at)+tag+sheet.slice(at);write(sheetPath,sheet)
  let types=read('[Content_Types].xml')
  const add=(part,type)=>{if(!types.includes(`PartName="${part}"`))types=types.replace('</Types>',`<Override PartName="${part}" ContentType="${type}"/></Types>`)}
  add(`/xl/drawings/${drawingName}`,'application/vnd.openxmlformats-officedocument.drawing+xml')
  charts.forEach((_,i)=>add(`/xl/charts/chart${firstChart+i}.xml`,'application/vnd.openxmlformats-officedocument.drawingml.chart+xml'))
  write('[Content_Types].xml',types)
  return Buffer.from(zipSync(files,{level:6}))
}
