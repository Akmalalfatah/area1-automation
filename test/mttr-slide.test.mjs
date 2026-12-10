import test from 'node:test'
import assert from 'node:assert/strict'
import {monthRange,nextMonth,regionalB1Month,hasB1Data} from '../server/mttr-slide.js'

test('monthRange returns consecutive months ending at the selected month',()=>{
  assert.deepEqual(monthRange('2026-02',3),['2025-12','2026-01','2026-02'])
  assert.equal(nextMonth('2026-12'),'2027-01')
  assert.throws(()=>monthRange('2026-13',3),error=>error.status===400)
  assert.equal(monthRange('2026-11',11)[0],'2026-01')
  assert.throws(()=>monthRange('2026-01',13),error=>error.status===400)
})

test('regionalB1Month pools tickets per regional and prefers KPIData per NOP',()=>{
  const kpiRows=[
    ...Array.from({length:10},(_,i)=>({nop:'NOP MEDAN',component:'B_1',severity:'CRITICAL',mttr_hours:i+1,occurred_at:'2026-09-03T00:00:00'})),
    {nop:'NOP MEDAN',component:'B_2.1',severity:'CRITICAL',mttr_hours:99,occurred_at:'2026-09-03T00:00:00'},
    {nop:'NOP MEDAN',component:'B_1',severity:'CRITICAL',mttr_hours:99,occurred_at:'2026-08-03T00:00:00'}
  ]
  const swfmItems=[
    {nop:'NOP MEDAN',severity:'CRITICAL',mttr_hours:500,occurred_at:'2026-09-04T00:00:00'},
    {nop:'NOP JAMBI',severity:'MAJOR',mttr_hours:6,occurred_at:'2026-09-05T00:00:00'}
  ]
  const month=regionalB1Month({kpiRows,swfmItems},'2026-09')
  const critical=month.R01_Sumbagut.severities.CRITICAL
  assert.equal(critical.tickets,10)
  assert.equal(critical.p90,9.1)
  assert.equal(critical.target,4)
  assert.equal(critical.achieved,false)
  assert.deepEqual(month.R01_Sumbagut.sources,['KPIData'])
  assert.equal(month.R02_Sumbagsel.severities.MAJOR.p90,6)
  assert.equal(month.R02_Sumbagsel.severities.MAJOR.achieved,true)
  assert.equal(month.R10_Sumbagteng.severities.LOW.p90,null)
  assert.equal(hasB1Data({kpiRows,swfmItems},'2026-07'),false)
})
