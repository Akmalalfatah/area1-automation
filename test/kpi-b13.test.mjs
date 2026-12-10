import test from 'node:test'
import assert from 'node:assert/strict'
import ExcelJS from 'exceljs'
import {parseKpiB13} from '../server/kpi-b13.js'

async function workbookBuffer(rows,{extraSheetFirst=false}={}){
  const workbook=new ExcelJS.Workbook()
  if(extraSheetFirst)workbook.addWorksheet('Info').addRow(['Catatan','bukan data'])
  const sheet=workbook.addWorksheet('Sheet1')
  sheet.addRow(['NOP','SOW Num','Severity','MTTR (Hours)','Date Occured','WO Ticket No'])
  rows.forEach(row=>sheet.addRow(row))
  return Buffer.from(await workbook.xlsx.writeBuffer())
}

test('KPIData B1-3 dibaca secara streaming, termasuk header di sheet kedua',async()=>{
  const buffer=await workbookBuffer([
    ['NOP MEDAN','B.1','Critical',3.5,new Date(Date.UTC(2026,0,5,8)),'T-1'],
    ['Binjai','B.2.1','MAJOR',7,new Date(Date.UTC(2026,1,2,8)),'T-2'],
    ['NOP MEDAN','B.1','Low','x',new Date(Date.UTC(2026,1,2,8)),'T-3']
  ],{extraSheetFirst:true})
  const result=await parseKpiB13(buffer,'R01_Sumbagut')
  assert.equal(result.sheet,'Sheet1')
  assert.equal(result.row_count,2)
  assert.deepEqual(result.rows.map(row=>[row.nop,row.component,row.severity,row.mttr_hours,row.period,row.ticket_number]),[
    ['NOP MEDAN','B_1','CRITICAL',3.5,'2026-01','T-1'],
    ['NOP BINJAI','B_2.1','MAJOR',7,'2026-02','T-2']
  ])
  assert.deepEqual(result.issues,[{row:4,message:'MTTR (Hours) tidak valid'}])
  assert.deepEqual(result.periods,['2026-01','2026-02'])
})

test('KPIData B1-3 menolak file rusak, header tidak lengkap, dan regional yang salah',async()=>{
  await assert.rejects(parseKpiB13(Buffer.from('bukan xlsx')),error=>error.status===422&&/tidak dapat dibaca/.test(error.message))
  const noHeader=new ExcelJS.Workbook();noHeader.addWorksheet('Sheet1').addRow(['NOP','Severity'])
  await assert.rejects(parseKpiB13(Buffer.from(await noHeader.xlsx.writeBuffer())),error=>error.status===422&&/Header/.test(error.message))
  const buffer=await workbookBuffer([['NOP MEDAN','B.1','Critical',3.5,new Date(Date.UTC(2026,0,5)),'T-1']])
  await assert.rejects(parseKpiB13(buffer,'R02_Sumbagsel'),error=>error.status===422&&/tidak sesuai/.test(error.message))
})
