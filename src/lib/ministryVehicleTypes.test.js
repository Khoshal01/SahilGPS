import test from 'node:test'
import assert from 'node:assert/strict'
import {ministryContractVehicle,ministryTotals} from './ministry.js'
test('declared plate types override model and abbreviate only bus and truck',()=>{for(const [type,label,category] of [['تکسی','تکسی','taxi'],['شخصی','شخصی','private'],['بس','ب','bus'],['لاری','ل','truck']]){for(const plate of [type,type+' کابل','هرات '+type])assert.deepEqual(ministryContractVehicle({plate_issue:plate,vehicle_type:'هایس'}),{vehicle:label,category})}})
test('province alone never borrows the separate vehicle model',()=>{assert.deepEqual(ministryContractVehicle({plate_issue:'کابل',vehicle_type:'404'}),{vehicle:'',category:'other'});assert.equal(ministryContractVehicle({plate_issue:'ل هرات'}).vehicle,'ل')})
test('taxi and private totals appear only when used and split renewals',()=>{assert.equal(ministryTotals([]).length,4);const totals=ministryTotals([{category:'taxi',renewal:false},{category:'taxi',renewal:true},{category:'private',renewal:true}]);assert.deepEqual(totals.find(r=>r.category==='taxi'),{category:'taxi',new:1,renewal:1});assert.deepEqual(totals.find(r=>r.category==='private'),{category:'private',new:0,renewal:1});assert.equal(totals.length,6)})

test('specific plate types retain summary categories when displayed as letters',()=>{
 for(const [type,vehicle,category] of [['هایس','ل','hiace'],['580-404','ب','bus'],['۵۸۰-۴۰۴','ب','bus'],['کاستر','ب','coaster']]){
  const row=ministryContractVehicle({plate_issue:type+' کابل',vehicle_type:'لاری'})
  assert.deepEqual(row,{vehicle,category});assert.equal(ministryTotals([{...row,renewal:true}]).find(r=>r.category===category).renewal,1)
 }
 assert.deepEqual(ministryContractVehicle({plate_issue:'ب کاستر کابل'}),{vehicle:'ب',category:'coaster'})
})
