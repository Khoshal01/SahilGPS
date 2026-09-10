import {netAmount} from './contractFinance.js'
export function branchCommission(branch, contract) {
 const renewal=contract.contract_operation==='update'||['renewal','extension'].includes(contract.contract_data?.contract_type)||contract.contract_data?.history_action==='renewal'
 const months=Number(contract.contract_term_months)||(contract.starts_on&&contract.expires_on?(new Date(contract.expires_on).getUTCFullYear()-new Date(contract.starts_on).getUTCFullYear())*12+new Date(contract.expires_on).getUTCMonth()-new Date(contract.starts_on).getUTCMonth():0)
 const key=(renewal?'update':'install')+(months===12?'_one_year':'_six_month')
 if(contract.finance_active===false)return 0
 const amount=branch[key+'_amount']
 return Math.round((amount!=null?Number(amount):netAmount(contract)*Number(branch[key+'_percentage']||0)/100)*100)/100
}
