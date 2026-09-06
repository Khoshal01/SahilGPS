import React from 'react';

// ============================================================================
// 1. EMBEDDED HIGH-FIDELITY VECTOR EMBLEMS (Exact Match to Official Template)
// ============================================================================

export const MinistryEmblem: React.FC = () => (
  <div className="flex items-center gap-2 select-none" style={{ height: '48px' }}>
    {/* 1. Islamic Emirate of Afghanistan State Emblem (Inner left in RTL) */}
    <svg viewBox="0 0 120 120" width="48" height="48" style={{ width: '48px', height: '48px' }} fill="none">
      <circle cx="60" cy="60" r="58" stroke="#1e293b" strokeWidth="1.2" fill="#ffffff" />
      <circle cx="60" cy="60" r="55" stroke="#1e293b" strokeWidth="0.8" strokeDasharray="2 2" />

      {/* Sunburst rays */}
      <g stroke="#1e293b" strokeWidth="1.2" strokeLinecap="round">
        <line x1="60" y1="18" x2="60" y2="10" />
        <line x1="50" y1="20" x2="44" y2="13" />
        <line x1="70" y1="20" x2="76" y2="13" />
        <line x1="41" y1="25" x2="33" y2="20" />
        <line x1="79" y1="25" x2="87" y2="20" />
        <line x1="35" y1="33" x2="26" y2="30" />
        <line x1="85" y1="33" x2="94" y2="30" />
      </g>

      {/* Mosque Dome & Rehal with Holy Quran */}
      <path d="M 42 70 L 42 46 C 42 36 78 36 78 46 L 78 70 Z" stroke="#1e293b" strokeWidth="1.5" fill="#f8fafc" />
      <path d="M 48 70 L 48 52 C 48 44 72 44 72 52 L 72 70 Z" stroke="#1e293b" strokeWidth="1.2" />

      <g transform="translate(60, 42)">
        <path d="M 0 0 Q -7 -5 -14 -3 L -14 7 Q -7 5 0 8 Q 7 5 14 7 L 14 -3 Q 7 -5 0 0 Z" fill="#ffffff" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="0" y1="0" x2="0" y2="8" stroke="#1e293b" strokeWidth="1.2" />
        <line x1="-8" y1="8" x2="8" y2="18" stroke="#1e293b" strokeWidth="1.4" />
        <line x1="8" y1="8" x2="-8" y2="18" stroke="#1e293b" strokeWidth="1.4" />
      </g>

      {/* Shahada */}
      <text x="60" y="62" fill="#1e293b" fontSize="5.5" fontWeight="bold" textAnchor="middle" fontFamily="Vazirmatn, Arial">
        لا اله الا الله
      </text>
      <text x="60" y="68" fill="#1e293b" fontSize="5.5" fontWeight="bold" textAnchor="middle" fontFamily="Vazirmatn, Arial">
        محمد رسول الله
      </text>

      {/* Wheat ears flanking both sides */}
      <path d="M 28 80 C 18 58 24 36 38 24 C 33 34 32 52 38 72 Z" fill="#334155" />
      <g stroke="#1e293b" strokeWidth="1.2" fill="#ffffff">
        <ellipse cx="25" cy="40" rx="3.5" ry="2" transform="rotate(-30 25 40)" />
        <ellipse cx="24" cy="48" rx="3.5" ry="2" transform="rotate(-20 24 48)" />
        <ellipse cx="25" cy="56" rx="3.5" ry="2" transform="rotate(-10 25 56)" />
        <ellipse cx="28" cy="65" rx="3.5" ry="2" transform="rotate(0 28 65)" />
      </g>

      <path d="M 92 80 C 102 58 96 36 82 24 C 87 34 88 52 82 72 Z" fill="#334155" />
      <g stroke="#1e293b" strokeWidth="1.2" fill="#ffffff">
        <ellipse cx="95" cy="40" rx="3.5" ry="2" transform="rotate(30 95 40)" />
        <ellipse cx="96" cy="48" rx="3.5" ry="2" transform="rotate(20 96 48)" />
        <ellipse cx="95" cy="56" rx="3.5" ry="2" transform="rotate(10 95 56)" />
        <ellipse cx="92" cy="65" rx="3.5" ry="2" transform="rotate(0 92 65)" />
      </g>

      {/* Ribbon with inscription */}
      <path d="M 28 85 C 44 80 76 80 92 85 L 86 94 C 72 90 48 90 34 94 Z" fill="#f1f5f9" stroke="#1e293b" strokeWidth="1.2" />
      <text x="60" y="89.5" fill="#1e293b" fontSize="5.5" fontWeight="bold" textAnchor="middle" fontFamily="Vazirmatn, Arial">
        د افغانستان اسلامی امارت
      </text>

      {/* Crossed swords */}
      <g stroke="#1e293b" strokeWidth="1.5" strokeLinecap="round">
        <line x1="42" y1="102" x2="78" y2="94" />
        <line x1="78" y1="102" x2="42" y2="94" />
        <circle cx="40" cy="103" r="2" fill="#1e293b" />
        <circle cx="80" cy="103" r="2" fill="#1e293b" />
      </g>
    </svg>

    {/* 2. Ministry of Transport & Civil Aviation Official Seal (Outer left in RTL) */}
    <svg viewBox="0 0 120 120" width="48" height="48" style={{ width: '48px', height: '48px' }} fill="none">
      <circle cx="60" cy="60" r="58" fill="#0284c7" stroke="#0369a1" strokeWidth="2" />
      <circle cx="60" cy="60" r="54" stroke="#ffffff" strokeWidth="1.5" />
      <circle cx="60" cy="60" r="44" fill="#38bdf8" stroke="#ffffff" strokeWidth="1.5" />

      {/* Top Arc Pashto Text */}
      <path id="topArcDoc" d="M 16 60 A 44 44 0 0 1 104 60" fill="none" />
      <text fill="#ffffff" fontSize="6.2" fontWeight="bold" fontFamily="Vazirmatn, Arial">
        <textPath href="#topArcDoc" startOffset="50%" textAnchor="middle">
          د ترانسپورت او هوایی چلند وزارت
        </textPath>
      </text>

      {/* Bottom Arc English Text */}
      <path id="bottomArcDoc" d="M 104 60 A 44 44 0 0 1 16 60" fill="none" />
      <text fill="#ffffff" fontSize="4.8" fontWeight="bold" fontFamily="Arial, sans-serif">
        <textPath href="#bottomArcDoc" startOffset="50%" textAnchor="middle">
          MINISTRY OF TRANSPORT & AVIATION
        </textPath>
      </text>

      {/* Landscape with Jet Airliner & Commercial Truck */}
      <clipPath id="innerCircleClipDoc">
        <circle cx="60" cy="60" r="43.5" />
      </clipPath>
      <g clipPath="url(#innerCircleClipDoc)">
        <rect x="15" y="15" width="90" height="90" fill="#0284c7" />
        <path d="M 15 78 Q 38 68 60 76 Q 82 68 105 78 L 105 105 L 15 105 Z" fill="#15803d" />
        <polygon points="60,68 64,105 56,105" fill="#475569" />
        <line x1="60" y1="70" x2="60" y2="105" stroke="#facc15" strokeWidth="1" strokeDasharray="3 2" />

        {/* Airplane */}
        <g transform="translate(60, 48)">
          <path d="M -26 -1 L 0 -5 L 26 -1 L 22 2 L 0 0 L -22 2 Z" fill="#ffffff" stroke="#0369a1" strokeWidth="0.8" />
          <ellipse cx="-11" cy="2" rx="2.5" ry="1.2" fill="#e2e8f0" stroke="#0369a1" strokeWidth="0.6" />
          <ellipse cx="11" cy="2" rx="2.5" ry="1.2" fill="#e2e8f0" stroke="#0369a1" strokeWidth="0.6" />
          <ellipse cx="0" cy="-2" rx="4" ry="12" fill="#ffffff" stroke="#0369a1" strokeWidth="0.8" />
          <path d="M -2.5 -9 Q 0 -11 2.5 -9 Q 2 -8 0 -8.5 Q -2 -8 -2.5 -9 Z" fill="#0284c7" />
          <polygon points="0,-12 -2,-6 2,-6" fill="#0284c7" />
        </g>

        {/* Commercial Truck */}
        <g transform="translate(60, 84)">
          <rect x="-6" y="-7" width="12" height="8" rx="1" fill="#ffffff" stroke="#1e293b" strokeWidth="0.8" />
          <rect x="-4.5" y="-5.5" width="9" height="3" rx="0.5" fill="#38bdf8" />
          <rect x="-3.5" y="-1.5" width="7" height="2" fill="#94a3b8" />
          <circle cx="-4.5" cy="-0.5" r="0.8" fill="#facc15" />
          <circle cx="4.5" cy="-0.5" r="0.8" fill="#facc15" />
        </g>
      </g>
    </svg>
  </div>
);

export const AfghanPanahLogo: React.FC<{ subtitle?: string }> = ({
  subtitle = 'سیستم ردیابی افغان پناه',
}) => (
  <div className="flex items-center gap-2 select-none" style={{ maxWidth: '260px' }}>
    {/* Orange Pin with letter P - Fixed 46x46 dimensions */}
    <div
      style={{
        width: '46px',
        height: '46px',
        minWidth: '46px',
        maxWidth: '46px',
        position: 'relative',
      }}
      className="shrink-0 flex items-center justify-center"
    >
      <svg
        viewBox="0 0 54 54"
        width="46"
        height="46"
        style={{ width: '46px', height: '46px', display: 'block' }}
        fill="none"
      >
        <path
          d="M 27 3 C 40.25 3 51 13.75 51 27 C 51 40.25 40.25 51 27 51 C 21.5 51 16.5 49.2 12.5 46 L 3 51 L 8 41.5 C 4.8 37.5 3 32.5 3 27 C 3 13.75 13.75 3 27 3 Z"
          fill="#ff5500"
        />
        <path
          d="M 21 15 L 30 15 C 34.5 15 37.5 18 37.5 22.5 C 37.5 27 34.5 30 30 30 L 26.5 30 L 26.5 39 L 21 39 Z M 26.5 20.5 L 26.5 24.5 L 30 24.5 C 31.5 24.5 32.5 23.8 32.5 22.5 C 32.5 21.2 31.5 20.5 30 20.5 Z"
          fill="#ffffff"
        />
      </svg>
    </div>

    {/* Text */}
    <div className="flex flex-col text-right leading-none">
      <span
        style={{
          fontFamily: 'Arial, sans-serif',
          fontSize: '15px',
          fontWeight: 900,
          color: '#000000',
          letterSpacing: '-0.2px',
          lineHeight: 1.15,
        }}
      >
        AFGHAN PANAH GPS
      </span>
      <span
        style={{
          fontSize: '12px',
          fontWeight: 700,
          color: '#ff5500',
          marginTop: '3px',
          lineHeight: 1.1,
        }}
      >
        {subtitle}
      </span>
    </div>
  </div>
);

// ============================================================================
// 2. OBLIGATIONS TEXT - EXACT WORDING FROM PAGE 2 OF OFFICIAL TEMPLATE
// ============================================================================

export const PROVIDER_OBLIGATIONS = [
  'نصب به موقع و درست آله ردیاب (G.P.S) و کتاوت، توسط تخنیکران مسلکی در واسطه نقلیه',
  'نصب، فعالسازی و آموزش استفاده از اپلیکیشن دستگاه (جی‌پی‌اس) برای مالک واسطه',
  'ثبت نمودن تمام مشخصات لازم در سیستم (G.P.S)',
  'فعال و اپدیت نگهداشتن آله ردیاب (G.P.S) طور ۲۴ ساعته',
  'ثبت نمودن مشخصات لازم جدید در صورت تغییر فعالیت، و تغییر مالکیت واسطه نقلیه',
  'همکاری لازم و موقعیت یابی در صورت مفقود شدن واسطه نقلیه',
  'ترمیم و حل مشکلات بعد از نصب دستگاه ردیاب (GPS) در وسایط نقلیه طور رایگان',
  'اگر در جریان ویا بر اثر نصب آله ردیاب (GPS) در واسطه نقلیه مشتری هر نوع عارضه رخ دهد شرکت مکلف به رفع عارضه یا پرداخت تاوان میباشد.',
  'اطلاع به موقع از بروز مشکلات تخنیکی دستگاه ردیاب به مشتری',
  'شرکت (جی‌پی‌اس) باید قبل از نصب دستگاه ردیاب (جی‌پی‌اس)، سیم‌کارت را راجستر و خدمات آن را فعال و داخل دستگاه ردیاب (جی‌پی‌اس)، قرار داده و بعد از آن دستگاه ردیاب (جی پی اس) را در واسطه نقلیه نصب نماید. هرگاه سیم‌کارت غیرفعال باشد، شرکت جی پی اس اجازه نصب دستگاه ردیاب (جی‌پی‌اس)، را ندارد.',
  'هرگاه سیم‌کارت دستگاه ردیاب (جی‌پی‌اس)، از سوی شبکه مخابراتی غیرفعال یا مسدود گردد، شرکت جی‌پی‌اس متعهد است در کوتاه‌ترین زمان آن را دوباره فعال یا سیم‌کارت جدید را اخذ و فعال نماید.',
  'ارائه خدمات به آن عده وسایط نقلیه که قبلاً دستگاه ردیاب (جی‌پی‌اس) به آن نصب بوده و قابلیت راجستر را دارا باشد.',
];

export const CLIENT_OBLIGATIONS = [
  { num: '1', text: 'مشتری باید قیمت و فیس خدمات شش ماه (GPS) را طور منظم و به موقع پرداخت نماید' },
  { num: '2', text: 'مشتری حق ندارد که دستگاه (G.P.S) را دستکاری ویا باز نماید در موقع ضرورت شرکت (G.P.S) را در جریان بگذارد، در صورت تخلف مجرم پنداشته میشود.' },
  { num: '3', text: 'مشتری باید بعداز نصب نمودن آله (G.P.S) در واسطه خویش، از فعال بودن آن در سیستم (G.P.S) اطمینان حاصل نماید.' },
  { num: '4', text: 'بعداز نصب نمودن آله (G.P.S) مشتری باید واسطه خویش را کاملاً بررسی نماید، بعداز حصول اطمینان، شرکت (G.P.S) مسؤلیت خرابی واسطه را ندارد.' },
  { num: '6', text: 'مالک واسطه نقلیه مکلف است تا واسطه نقلیه خویش را از طریق سیستم (GPS) طور دوامدار کنترول و نظارت نماید، در صورت غیر فعال شدن ویا بروز هرنوع مشکلات در آله ردیاب (GPS) با شرکت مربوطه در تماس شود، در صورت عدم همکاری ریاست خدمات تخنیکی ومصؤنیت را در جریان نماید.' },
  { num: '7', text: 'هرگاه مالک واسطه از خدمات شرکت (GPS) راضی نباشد، میتواند فورم تبدیلی خدمات (GPS) را از شعبات مربوطه وزارت اخذ و تکمیل نماید و با شرکت دیگر خدمات (GPS) را ادامه دهد.' },
  { num: '8', text: 'مشتر مکلف است تا از هرگونه تغییر فعالیت ترانسپورتی از یک شرکت به شرکت ترانسپورتی دیگر یا تغییر مالکیت (فروش واسطه) یا تغییر راننده، شرکت (G.P.S) را اطلاع دهد تا مشخصات آن در سیستم اصلاح و ثبت گردد.' },
  { num: '8', text: 'ارائه معلومات دقیق و موثق به شرکت (GPS) جهت ثبت آن در سیستم (GPS).' },
];

// ============================================================================
// 3. MAIN CONTRACT DOCUMENT (EXACT 2-PAGE LANDSCAPE LAYOUT)
// ============================================================================

export interface ContractDocumentProps {
  contract: any;
  language?: 'fa' | 'ps';
  id?: string;
}

export const ContractDocument: React.FC<ContractDocumentProps> = ({
  contract,
  language = 'fa',
  id = 'contract-printable-document',
}) => {
  const d = contract?.contract_data || {};

  const totalAmount =
    d.total_amount || (Number(d.device_price || 0) + Number(d.service_fee || 0));

  return (
    <div
      id={id}
      dir="rtl"
      className="contract-document mx-auto bg-white text-black select-text"
      style={{
        width: '100%',
        maxWidth: '1120px',
        color: '#000000',
        fontFamily: "'Vazirmatn', 'Noto Naskh Arabic', Arial, sans-serif",
      }}
    >
      {/* ==================================================================== */}
      {/* PAGE 1: EXACT MATCH TO OFFICIAL TEMPLATE PAGE 1                      */}
      {/* ==================================================================== */}
      <div
        id="contract-page-1"
        className="contract-page relative bg-white p-2.5 sm:p-3.5 border-2 border-black shadow-md print:shadow-none print:border-none"
        style={{
          boxSizing: 'border-box',
          width: '100%',
        }}
      >
        {/* TOP HEADER: In RTL: First child is on RIGHT, second in CENTER, third on LEFT */}
        <div className="flex items-center justify-between border-b-2 border-black pb-1.5 mb-1.5 px-1">
          {/* 1. RIGHT: Afghan Panah GPS Logo */}
          <div className="flex justify-start items-center">
            <AfghanPanahLogo />
          </div>

          {/* 2. CENTER: Title with exact colors */}
          <div className="text-center flex-1 px-2">
            <h1 className="text-xl sm:text-2xl font-black tracking-normal leading-tight m-0">
              <span className="text-black">افغان </span>
              <span className="text-[#e00613] font-black">پناه </span>
              <span className="text-black">د موټرو د ردیابی شرکت</span>
            </h1>
          </div>

          {/* 3. LEFT: Ministry Seal & Islamic Emirate State Emblem */}
          <div className="flex justify-end items-center">
            <MinistryEmblem />
          </div>
        </div>

        {/* GREEN BANNER: FORM TITLE & ANNEX */}
        <div className="contract-color-row contract-banner flex items-center justify-between bg-[#15803d] text-white font-black px-3 py-1 border-2 border-black mb-1 text-xs sm:text-sm">
          <div className="flex-1 text-center font-black tracking-wide">
            فورم نصب دستگاه ردیاب جی پی اس (GPS) در وسایط نقلیه ترانسپورتی
          </div>
          <div className="text-left font-black text-xs whitespace-nowrap pl-1">
            ضمیمه شماره (۲)
          </div>
        </div>

        {/* SECTION 1: بخش (اول) مشخصات و معلومات قرارداد */}
        <div className="border-2 border-black mb-1.5 overflow-hidden">
          <div className="contract-color-row bg-[#0284c7] text-white text-center font-black py-0.5 px-2 text-xs border-b-2 border-black tracking-wide">
            بخش (اول) مشخصات و معلومات قرارداد
          </div>

          <table className="w-full border-collapse text-center text-[10.5px] sm:text-[11.5px] font-bold">
            <tbody>
              {/* Row 1 */}
              <tr className="border-b-2 border-black font-bold bg-white">
                <td className="border-l-2 border-black p-1 w-[14%] font-black text-black">
                  نمبر مسلسل {contract?.contract_number || '—'}
                </td>
                <td className="border-l-2 border-black p-1 w-[13%] font-bold">
                  قرارداد جدید
                </td>
                <td className="border-l-2 border-black p-1 w-[13%] font-bold">
                  قرارداد تمدیدی
                </td>
                <td className="border-l-2 border-black p-1 w-[12%] font-bold">
                  شروع قرارداد
                </td>
                <td className="p-1 w-[48%] font-black" colSpan={3}>
                  پرداخت های مالی
                </td>
              </tr>

              {/* Row 2 */}
              <tr className="border-b-2 border-black">
                <td className="border-l-2 border-black p-1 font-black bg-white">
                  تاریخ آغاز
                </td>
                <td className="border-l-2 border-black p-1 font-black text-black font-mono">
                  {contract?.contract_type !== 'renewal' ? contract?.starts_on : ''}
                </td>
                <td className="border-l-2 border-black p-1 font-mono font-bold">
                  {contract?.contract_type === 'renewal' ? (contract?.starts_on || '') : ''}
                </td>
                <td className="border-l-2 border-black p-1 font-black" rowSpan={2}></td>
                <td className="border-l-2 border-black p-1 w-[18%] font-bold">
                  قیمت فی واحد دستگاه (GPS) به افغانی
                </td>
                <td className="border-l-2 border-black p-1 w-[16%] font-bold">
                  مبلغ فیس خدمات ردیابی 12 ماه
                </td>
                <td className="p-1 w-[20%] font-black">
                  مجموع مصارف به افغانی
                </td>
              </tr>

              {/* Row 3 */}
              <tr>
                <td className="border-l-2 border-black p-1 font-black bg-white">
                  تاریخ ختم
                </td>
                <td className="border-l-2 border-black p-1 font-black text-black font-mono">
                  {contract?.contract_type !== 'renewal' ? contract?.expires_on : ''}
                </td>
                <td className="border-l-2 border-black p-1 font-mono">{contract?.contract_type === 'renewal' ? contract?.expires_on : ''}</td>
                <td className="border-l-2 border-black p-1 font-black font-mono text-sm">
                  {Number(d.device_price || 0).toLocaleString()}
                </td>
                <td className="border-l-2 border-black p-1 font-black font-mono text-sm">
                  {Number(d.service_fee || 0).toLocaleString()}
                </td>
                <td className="p-1 text-[10px]">
                  <div className="flex items-center justify-around gap-1 font-bold">
                    <span>
                      به حروف ({d.total_amount_words ?? ''})
                    </span>
                    <span className="font-black border-r-2 border-black pr-1 font-mono text-xs">
                      به عدد ({totalAmount ? Number(totalAmount).toLocaleString() : '5400'})
                    </span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* SECTION 2: بخش (دوم) مشخصات آله ردیاب (G.P.S) */}
        <div className="border-2 border-black mb-1.5 overflow-hidden">
          <div className="contract-color-row bg-[#0284c7] text-white text-center font-black py-0.5 px-2 text-xs border-b-2 border-black tracking-wide">
            بخش (دوم) مشخصات آله ردیاب (G.P.S)
          </div>

          <table className="w-full border-collapse text-center text-[10.5px] sm:text-[11.5px] font-bold">
            <thead>
              <tr className="border-b-2 border-black font-black bg-white">
                <td className="border-l-2 border-black p-1 w-[15%]">نمبر IMEI</td>
                <td className="border-l-2 border-black p-1 w-[14%]">شماره سیم کارت آله (G.P.S)</td>
                <td className="border-l-2 border-black p-1 w-[8%]">مدت گرانتی</td>
                <td className="border-l-2 border-black p-1 w-[9%]">نوعیت آله</td>
                <td className="border-l-2 border-black p-1 w-[10%]">نظارت وکنترول</td>
                <td className="border-l-2 border-black p-1 w-[11%]">ساحه پوشش</td>
                <td className="border-l-2 border-black p-1 w-[9%]">اتصال شبکه</td>
                <td className="border-l-2 border-black p-1 w-[9%]">دقت ردیابی</td>
                <td className="p-1 w-[15%]" colSpan={2}>ردیابی از طریق مبایل</td>
              </tr>
              <tr className="border-b-2 border-black text-[9.5px] font-bold bg-white">
                <td colSpan={8} className="border-l-2 border-black"></td>
                <td className="border-l-2 border-black p-0.5 w-[7.5%]">آنلاین از طریق (اپلکیشن)</td>
                <td className="p-0.5 w-[7.5%]">آفلاین از طریق مسیج (SMS)</td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-l-2 border-black p-1 font-black tracking-wider font-mono text-[11px]">
                  {d.imei ?? ''}
                </td>
                <td className="border-l-2 border-black p-1 font-black font-mono">
                  {d.sim_number ?? ''}
                </td>
                <td className="border-l-2 border-black p-1 font-black">
                  {d.warranty ?? ''}
                </td>
                <td className="border-l-2 border-black p-1 font-black font-mono">
                  {d.device_type ?? ''}
                </td>
                <td className="border-l-2 border-black p-1 font-bold">
                  {d.monitoring_hours ?? ''}
                </td>
                <td className="border-l-2 border-black p-1 font-bold">
                  {d.coverage_area ?? ''}
                </td>
                <td className="border-l-2 border-black p-1 font-black font-mono">
                  {d.network_connection ?? ''}
                </td>
                <td className="border-l-2 border-black p-1 font-bold">
                  {d.tracking_accuracy ?? ''}
                </td>
                <td className="border-l-2 border-black p-1 text-center font-black text-emerald-700 text-sm">✓</td>
                <td className="p-1 text-center font-black text-emerald-700 text-sm">✓</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* SECTION 3: بخش (سوم) مشخصات مشتری */}
        <div className="border-2 border-black mb-1.5 overflow-hidden">
          <div className="contract-color-row bg-[#0284c7] text-white text-center font-black py-0.5 px-2 text-xs border-b-2 border-black tracking-wide">
            بخش (سوم) مشخصات مشتری
          </div>

          <table className="w-full border-collapse text-[10.5px] sm:text-[11.5px] font-bold">
            <thead>
              <tr className="border-b-2 border-black font-black text-center bg-white">
                <th className="border-l-2 border-black p-1 w-[33%]">مشخصات مالک واسطه</th>
                <th className="border-l-2 border-black p-1 w-[33%]">مشخصات راننده</th>
                <th className="p-1 w-[34%]">مشخصات شرکت ترانسپورتی</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black">
                <td className="border-l-2 border-black p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">اسم:</span>
                    <span className="font-black text-black">{d.owner_name ?? ''}</span>
                  </div>
                </td>
                <td className="border-l-2 border-black p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">اسم:</span>
                    <span className="font-black text-black">{d.driver_name ?? ''}</span>
                  </div>
                </td>
                <td className="p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">اسم شرکت:</span>
                    <span className="font-black text-black">{d.company_name ?? ''}</span>
                  </div>
                </td>
              </tr>

              <tr className="border-b border-black">
                <td className="border-l-2 border-black p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">شماره های تماس:</span>
                    <span className="font-black font-mono text-black">{d.owner_phone ?? ''}</span>
                  </div>
                </td>
                <td className="border-l-2 border-black p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">شماره های تماس:</span>
                    <span className="font-black font-mono text-black">{d.driver_phone ?? ''}</span>
                  </div>
                </td>
                <td className="p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">اسم مسؤل شرکت:</span>
                    <span className="font-black text-black">{d.company_owner ?? ''}</span>
                  </div>
                </td>
              </tr>

              <tr className="border-b border-black">
                <td className="border-l-2 border-black p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">نمبرتذکره:</span>
                    <span className="font-black font-mono text-black">{d.nid ?? ''}</span>
                  </div>
                </td>
                <td className="border-l-2 border-black p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">لین (خط سیر):</span>
                    <span className="font-black text-black">{d.driver_route ?? ''}</span>
                  </div>
                </td>
                <td className="p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">شماره های تماس:</span>
                    <span className="font-black font-mono text-black">{d.company_phone ?? ''}</span>
                  </div>
                </td>
              </tr>

              <tr>
                <td className="border-l-2 border-black p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">آدرس:</span>
                    <span className="font-black text-black">{d.owner_address ?? ''}</span>
                  </div>
                </td>
                <td className="border-l-2 border-black p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">ترمینل/ هډه:</span>
                    <span className="font-black text-black">{d.driver_terminal ?? ''}</span>
                  </div>
                </td>
                <td className="p-1">
                  <div className="contract-field-row flex justify-start gap-2 text-right items-center px-1">
                    <span className="font-bold text-slate-800">آدرس:</span>
                    <span className="font-black text-black">{d.company_address ?? ''}</span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* SECTION 4: بخش (چهارم) مشخصات تخنیکی واسطه نقلیه */}
        <div className="border-2 border-black overflow-hidden">
          <div className="contract-color-row bg-[#0284c7] text-white text-center font-black py-0.5 px-2 text-xs border-b-2 border-black tracking-wide">
            بخش (چهارم) مشخصات تخنیکی واسطه نقلیه
          </div>

          <table className="w-full border-collapse text-center text-[10.5px] sm:text-[11.5px] font-bold">
            <thead>
              <tr className="border-b-2 border-black font-black bg-white">
                <td className="border-l-2 border-black p-1 w-[12%]">نمبر پلیت واسطه</td>
                <td className="border-l-2 border-black p-1 w-[14%]">محل صدور و نوعیت پلیت</td>
                <td className="border-l-2 border-black p-1 w-[14%]">نوعیت واسطه</td>
                <td className="border-l-2 border-black p-1 w-[10%]">مودل واسطه</td>
                <td className="border-l-2 border-black p-1 w-[10%]">رنگ واسطه</td>
                <td className="border-l-2 border-black p-1 w-[18%]">ظرفیت (چوکی) وزن مجموعی (تن)</td>
                <td className="p-1 w-[22%]">نمبر شاسی واسطه</td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border-l-2 border-black p-1.5 font-black font-mono text-base text-blue-950">
                  {d.plate_number ?? ''}
                </td>
                <td className="border-l-2 border-black p-1.5 font-black text-black">
                  {d.plate_issue ?? ''}
                </td>
                <td className="border-l-2 border-black p-1.5 font-black text-black">
                  {d.vehicle_type ?? ''}
                </td>
                <td className="border-l-2 border-black p-1.5 font-black font-mono text-black">
                  {d.vehicle_model ?? ''}
                </td>
                <td className="border-l-2 border-black p-1.5 font-black text-black">
                  {d.vehicle_color ?? ''}
                </td>
                <td className="border-l-2 border-black p-1.5 font-black text-black">
                  {d.capacity ?? ''}
                </td>
                <td className="p-1.5 font-black font-mono text-xs tracking-wider uppercase text-black">
                  {d.chassis_number ?? ''}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Screen spacer between Page 1 and Page 2 (hidden during PDF and Print) */}
      <div className="no-print my-6 border-b-2 border-dashed border-slate-300 text-center relative">
        <span className="bg-slate-100 text-slate-600 text-xs px-3 py-1 rounded-full font-bold relative -top-3">
          صفحه دوم قرارداد (مکلفیت‌ها و امضاها)
        </span>
      </div>

      {/* ==================================================================== */}
      {/* PAGE 2: EXACT MATCH TO OFFICIAL TEMPLATE PAGE 2                      */}
      {/* ==================================================================== */}
      <div
        id="contract-page-2"
        className="contract-page relative bg-white p-2.5 sm:p-3.5 border-2 border-black shadow-md print:shadow-none print:border-none"
        style={{
          boxSizing: 'border-box',
          width: '100%',
        }}
      >
        {/* SECTION 5: بخش (پنجم) مشخصات شرکت ارائیه دهنده خدمات ردیابی (G.P.S) */}
        <div className="border-2 border-black mb-1.5 overflow-hidden">
          <div className="contract-color-row bg-[#0284c7] text-white text-center font-black py-0.5 px-2 text-xs border-b-2 border-black tracking-wide">
            بخش (پنجم) مشخصات شرکت ارائیه دهنده خدمات ردیابی (G.P.S)
          </div>

          <div className="grid grid-cols-2 divide-x-2 divide-x-reverse divide-black">
            {/* Right Column: Provider Representative */}
            <div className="text-[10px] sm:text-[11px] font-bold">
              <div className="bg-white font-black p-0.5 text-center border-b-2 border-black">
                مشخصات قرارداد دهنده (نماینده/مسؤل) شرکت (G.P.S)
              </div>
              <div className="divide-y border-black">
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">اسم:</span>
                  <span className="font-black text-black">{d.provider_name ?? ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2 h-6 items-center">
                  <span className="font-bold text-slate-800">امضا:</span>
                  <span className="italic text-slate-400 font-serif text-xs">[امضأ مسؤل]</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">تاریخ:</span>
                  <span className="font-black font-mono text-black">{contract?.starts_on || ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2 h-6 items-center">
                  <span className="font-bold text-slate-800">مهر/ تاپه:</span>
                  <span className="italic text-slate-400 text-xs">[محل مهر شرکت]</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">شماره تماس شرکت:</span>
                  <span className="font-black font-mono text-black">{d.provider_phone ?? ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">آدرس دفتر (ولایت مربوطه):</span>
                  <span className="font-black text-black">{d.company_address ?? ''}</span>
                </div>
              </div>
            </div>

            {/* Left Column: Technician */}
            <div className="text-[10px] sm:text-[11px] font-bold">
              <div className="bg-white font-black p-0.5 text-center border-b-2 border-black">
                مشخصات تکنیشن/ نصب کننده آله (G.P.S)
              </div>
              <div className="divide-y border-black">
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">اسم:</span>
                  <span className="font-black text-black">{d.technician_name ?? ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">آیا سرعت واسطه توسط آله (Multiplexer) قید گردید؟</span>
                  <span className="font-black text-blue-900">{d.is_speed_multiplexer_installed ?? ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">آیا برای مالک واسطه موبایل اپلیکیشن فعال گردید؟</span>
                  <span className="font-black text-emerald-800">{d.is_app_activated ?? ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">امضا و تاریخ:</span>
                  <span className="font-black font-mono text-black">{contract?.starts_on || ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2 h-6 items-center">
                  <span className="font-bold text-slate-800">مهر/ تاپه:</span>
                  <span className="italic text-slate-400 text-xs">[محل مهر تخنیکر]</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">آدرس (نصب GPS):</span>
                  <span className="font-black text-black">{d.install_address ?? ''}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 6: بخش(ششم) ریاست/آمریت/مدیریت خدمات تخنیکی و مصؤنیت وزارت ترانسپورت و هوانوردی */}
        <div className="border-2 border-black mb-1.5 overflow-hidden">
          <div className="contract-color-row bg-[#0284c7] text-white text-center font-black py-0.5 px-2 text-xs border-b-2 border-black tracking-wide">
            بخش(ششم) ریاست/آمریت/مدیریت خدمات تخنیکی و مصؤنیت وزارت ترانسپورت و هوانوردی
          </div>

          <div className="grid grid-cols-2 divide-x-2 divide-x-reverse divide-black text-[10px] sm:text-[11px] font-bold">
            {/* Right: Inspection Officer */}
            <div>
              <div className="bg-white font-black p-0.5 text-center border-b-2 border-black">
                مشخصات مسؤل بررسی کننده نصب آله (G.P.S)
              </div>
              <div className="divide-y border-black">
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">اسم:</span>
                  <span className="font-black text-black">{d.inspector_name ?? ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">وظیفه:</span>
                  <span className="font-black text-black">{d.inspector_role ?? ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">تاریخ:</span>
                  <span className="font-black font-mono text-black">{d.inspector_date || contract?.starts_on || ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2 h-6 items-center">
                  <span className="font-bold text-slate-800">امضا:</span>
                  <span className="italic text-slate-400 text-xs">[محل امضا]</span>
                </div>
              </div>
            </div>

            {/* Left: System Approver */}
            <div>
              <div className="bg-white font-black p-0.5 text-center border-b-2 border-black">
                مشخصات شخص تائید کننده در سیستم (G.P.S)
              </div>
              <div className="divide-y border-black">
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">اسم و وظیفه:</span>
                  <span className="font-black text-black">{d.system_approver_name ?? ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2">
                  <span className="font-bold text-slate-800">تاریخ:</span>
                  <span className="font-black font-mono text-black">{d.system_approver_date || contract?.starts_on || ''}</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2 h-6 items-center">
                  <span className="font-bold text-slate-800">امضا:</span>
                  <span className="italic text-slate-400 text-xs">[محل امضا]</span>
                </div>
                <div className="contract-field-row flex justify-start gap-2 text-right p-1 px-2 h-6 items-center">
                  <span className="font-bold text-slate-800">مهر/ تاپه:</span>
                  <span className="italic text-slate-400 text-xs">[محل مهر/ټاپه]</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 7: بخش(هفتم) مکلفیت ها */}
        <div className="border-2 border-black overflow-hidden">
          <div className="contract-color-row bg-[#0284c7] text-white text-center font-black py-0.5 px-2 text-xs border-b-2 border-black tracking-wide">
            بخش(هفتم) مکلفیت ها
          </div>

          <div className="grid grid-cols-2 divide-x-2 divide-x-reverse divide-black font-bold">
            {/* Right Column: Provider Obligations (12 Articles) */}
            <div>
              <div className="contract-color-row bg-[#86efac] text-black font-black p-1 text-center border-b-2 border-black text-[10px]">
                مکلفیت های شرکت ارائه دهنده خدمات ردیابی (G.P.S)، که به صورت رایگان عرضه می نماید
              </div>
              <div className="p-1.5 text-[9px] leading-snug space-y-1 font-bold">
                {PROVIDER_OBLIGATIONS.map((item, index) => (
                  <div key={index} className="flex items-start gap-1 text-justify">
                    <span className="font-black text-black shrink-0">-{index + 1}</span>
                    <span className="font-bold text-black">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Left Column: Owner & Driver Obligations (Articles from official PDF) */}
            <div>
              <div className="contract-color-row bg-[#86efac] text-black font-black p-1 text-center border-b-2 border-black text-[10px]">
                مکلفیت های مالک و راننده واسطه
              </div>
              <div className="p-1.5 text-[9px] leading-snug space-y-1 font-bold">
                {CLIENT_OBLIGATIONS.map((item, index) => (
                  <div key={index} className="flex items-start gap-1 text-justify">
                    <span className="font-black text-black shrink-0">-{item.num}</span>
                    <span className="font-bold text-black">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractDocument;
