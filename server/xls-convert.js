// Export eKPI ".xls" sebenarnya XML Spreadsheet 2003 (kadang seluruh tag-nya
// ter-escape menjadi &lt;...&gt;). File itu diubah menjadi .xlsx asli supaya
// alur upload yang sudah ada (ExcelJS) tetap dipakai tanpa perubahan.
import ExcelJS from 'exceljs'

const decode=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(Number(n))).replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&amp;/g,'&')
const attr=(tag,name)=>{const m=tag.match(new RegExp('(?:ss:)?'+name+'="([^"]*)"'));return m?decode(m[1]):null}

export const isZip=buffer=>buffer?.length>3&&buffer[0]===0x50&&buffer[1]===0x4B
export const isBiffXls=buffer=>buffer?.length>8&&buffer.readUInt32BE(0)===0xD0CF11E0

// Mengembalikan buffer .xlsx dari teks XML Spreadsheet 2003, atau null bila bukan format itu.
export async function spreadsheetMlToXlsx(buffer){
  let text=buffer.toString('utf8').replace(/^﻿/,'')
  if(/^\s*&lt;/.test(text))text=decode(text)
  if(!/<Workbook[\s>]/.test(text)||!/urn:schemas-microsoft-com:office:spreadsheet/.test(text))return null
  const workbook=new ExcelJS.Workbook()
  for(const [,sheetTag,body] of text.matchAll(/<(?:ss:)?Worksheet\b([^>]*)>([\s\S]*?)<\/(?:ss:)?Worksheet>/g)){
    const sheet=workbook.addWorksheet((attr(sheetTag,'Name')||'Sheet'+(workbook.worksheets.length+1)).slice(0,31))
    let r=0
    for(const [,rowTag,rowBody=''] of body.matchAll(/<(?:ss:)?Row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:ss:)?Row>)/g)){
      const index=Number(attr(rowTag,'Index'));r=index||r+1;let c=0
      for(const [,cellTag,cellBody=''] of rowBody.matchAll(/<(?:ss:)?Cell\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:ss:)?Cell>)/g)){
        const ci=Number(attr(cellTag,'Index'));c=ci||c+1
        const data=cellBody.match(/<(?:ss:)?Data\b([^>]*)>([\s\S]*?)<\/(?:ss:)?Data>/)
        if(data){
          const type=attr(data[1],'Type'),raw=decode(data[2].replace(/<[^>]+>/g,''))
          let value=raw
          if(type==='Number'&&raw.trim()!==''&&Number.isFinite(Number(raw)))value=Number(raw)
          else if(type==='DateTime'){const d=new Date(raw.endsWith('Z')?raw:raw+'Z');if(!Number.isNaN(d.getTime()))value=d}
          else if(type==='Boolean')value=raw==='1'
          sheet.getCell(r,c).value=value
        }
        const across=Number(attr(cellTag,'MergeAcross'));if(across>0)c+=across
      }
    }
  }
  if(!workbook.worksheets.length)return null
  return Buffer.from(await workbook.xlsx.writeBuffer())
}

// Untuk file upload multer: .xls (XML 2003) diubah ke .xlsx di tempat.
export async function normalizeExcelUpload(file){
  if(!file||!/\.xls$/i.test(file.originalname||''))return file
  if(isZip(file.buffer)){file.originalname=file.originalname.replace(/\.xls$/i,'.xlsx');return file}
  const converted=await spreadsheetMlToXlsx(file.buffer)
  if(!converted){const e=new Error(isBiffXls(file.buffer)?'File .xls format lama (Excel 97-2003 biner) belum didukung. Buka di Excel lalu Save As .xlsx.':'File .xls tidak dapat dibaca.');e.status=400;throw e}
  file.buffer=converted;file.size=converted.length;file.originalname=file.originalname.replace(/\.xls$/i,'.xlsx')
  return file
}
