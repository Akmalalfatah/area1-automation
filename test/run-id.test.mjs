import test from 'node:test'
import assert from 'node:assert/strict'
import {assertRunId} from '../server/services.js'

test('assertRunId accepts generated run ids',()=>{
  assert.equal(assertRunId('105cff4345a5'),'105cff4345a5')
  assert.equal(assertRunId('run_2026-09'),'run_2026-09')
})

test('assertRunId rejects path traversal and empty values',()=>{
  for(const value of ['../../server','..','a/b','a\\b','',null,undefined,'x'.repeat(65),'%2e%2e'])
    assert.throws(()=>assertRunId(value),error=>error.status===400,String(value))
})
