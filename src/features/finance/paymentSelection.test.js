import test from 'node:test'
import assert from 'node:assert/strict'
import { allocateSelectedPayment, selectedPaymentRemaining, selectedPaymentRows } from './paymentSelection.js'

const rows = [
  {contract:{id:'a'},remaining:5150},
  {contract:{id:'b'},remaining:2000},
  {contract:{id:'paid'},remaining:0}
]

test('selected totals include only unpaid selected contracts',()=>{
 assert.deepEqual(selectedPaymentRows(rows,['paid','b']).map(item=>item.contract.id),['b'])
 assert.equal(selectedPaymentRemaining(rows,['a','b']),7150)
})

test('partial and full payments allocate in the selected row order',()=>{
 assert.deepEqual(allocateSelectedPayment(rows,['a','b'],6000).map(item=>[item.row.contract.id,item.amount]),[['a',5150],['b',850]])
 assert.deepEqual(allocateSelectedPayment(rows,['b'],2001),[])
})
