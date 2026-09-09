import test from 'node:test'
import assert from 'node:assert/strict'
import {stockPayload,stockBalances} from './stock.js'
test('identifiers retain leading zeros and invalid inputs are rejected',()=>{const form={received_on:'2026-09-09',device_model:'A',device_brand:'B',device_imei:'00123',quantity:4};assert.equal(stockPayload(form,'device').device_imei,'00123');for(const change of [{quantity:0},{quantity:1.5},{received_on:'2026-02-30'},{device_brand:''}])assert.throws(()=>stockPayload({...form,...change},'device'))})
test('stock aggregates receipts and deducts branch and technician assignments by identifier',()=>{const base={kind:'device',device_imei:'00123'};const balances=stockBalances([{...base,quantity:5},{...base,quantity:2}],[{...base,quantity:2},{...base,quantity:1}]);assert.equal(balances[0].quantity,7);assert.equal(balances[0].assigned,3);assert.equal(balances[0].available,4)})
test('SIM and device identifiers stay separate and missing receipts remain visible',()=>{const rows=stockBalances([{kind:'sim',sim_number:'123',quantity:2}],[{kind:'device',device_imei:'123',quantity:1}]);assert.equal(rows.length,2);assert.equal(rows[0].available,2);assert.equal(rows[1].available,-1)})

test('sales reduce available devices separately from assignments',()=>{const base={kind:'device',device_imei:'001'};const rows=stockBalances([{...base,quantity:10}],[{...base,quantity:3}],[{device_imei:'001',quantity:2}]);assert.equal(rows[0].available,5);assert.equal(rows[0].sold,2);assert.equal(rows[0].assigned,3)})
