import { supabase } from './supabase';
import { financeSettings } from './contractFinance';

export const normalizeSearch = (value) => String(value ?? '').toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[۰-۹]/g, c => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c))).replace(/[٠-٩]/g, c => String('٠١٢٣٤٥٦٧٨٩'.indexOf(c))).trim();
export function matchesContract(contract, query) {
  const d = contract.contract_data || {};
  const text = normalizeSearch([contract.contract_number, d.owner_name, d.owner_phone, d.nid, d.driver_name, d.driver_phone, d.company_name, d.plate_number, d.imei].join(' '));
  return normalizeSearch(query).split(/\s+/).every(term => text.includes(term));
}
export function contractPayload(contract, mode, parent) {
  if (!contract.contract_data.owner_name?.trim()) throw new Error('نام مالک ضروری است.');
  if (!contract.branch_id && !contract.technician_id) throw new Error('یک نمایندگی یا تکنیشن اصلی برای قرارداد انتخاب کنید.');
  const contractAmount = Number(String(contract.contract_data.total_amount_number || '').replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(contractAmount) || contractAmount <= 0) throw new Error('مبلغ قرارداد ضروری است.');
  const validDate = value => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
  if (!validDate(contract.starts_on) || !validDate(contract.expires_on) || contract.expires_on <= contract.starts_on) throw new Error('تاریخ ختم باید بعد از تاریخ آغاز باشد.');
  const payload = { ...financeSettings(contract),
    language: contract.language, starts_on: contract.starts_on, expires_on: contract.expires_on, technician_id: contract.technician_id || null, branch_id: contract.branch_id || null,
    parent_contract_id: mode === 'new' ? null : parent?.id || null,
    contract_data: { ...contract.contract_data, contract_type: contract.contract_type, history_action: mode },
  };
  // New saves always use the database-generated number, never a previous number.
  return payload;
}
export async function listContracts() {
  if (!supabase) throw new Error('اتصال به دیتابیس تنظیم نشده است.');
  const rows = [];
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await supabase.from('contracts').select('*').order('created_at', { ascending: false }).order('id').range(offset, offset + 999);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 1000) return rows;
  }
}
export async function insertContract(payload) {
  if (!supabase) throw new Error('اتصال به دیتابیس تنظیم نشده است.');
  const { data, error } = await supabase.from('contracts').insert(payload).select().single();
  if (error) throw error;
  return data;
}
