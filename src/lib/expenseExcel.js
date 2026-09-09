import * as XLSX from 'xlsx'
import { recordsWorkbook } from './recordsSpreadsheet.js'
import { expenseOwnerOptions } from './expenseOwners.js'
export async function expenseWorkbookBuffer(records,branches,technicians,employees,t,template=false) {
 const { default: ExcelJS } = await import('exceljs')
 const workbook=new ExcelJS.Workbook(),sheet=workbook.addWorksheet('Expenses')
 const source=recordsWorkbook('expense',records,branches,technicians,t,template,employees)
 sheet.addRows(XLSX.utils.sheet_to_json(source.Sheets.Expenses,{header:1}))
 sheet.columns.forEach((column,index)=>{column.width=index===1?45:25})
 sheet.getRow(1).font={bold:true};sheet.views=[{state:'frozen',ySplit:1}]
 const choices=workbook.addWorksheet('Choices');choices.state='veryHidden'
 const options=expenseOwnerOptions(branches,technicians,employees,t)
 options.forEach(option=>choices.addRow([option.label]))
 workbook.definedNames.add(`Choices!$A$1:$A$${options.length}`,'ExpenseOwners')
 for(let row=2;row<=Math.max(1001,records.length+101);row++) sheet.getCell(row,2).dataValidation={type:'list',allowBlank:false,formulae:['ExpenseOwners'],showErrorMessage:true,errorStyle:'stop',errorTitle:t.responsibleFor || 'Responsible for',error:t.selectExpenseOwner || 'Select an entry from the list.'}
 sheet.getColumn(4).numFmt='#,##0.00'
 return workbook.xlsx.writeBuffer()
}
