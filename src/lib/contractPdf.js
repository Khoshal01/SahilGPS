import { PDFDocument } from 'pdf-lib';

// Let the browser shape Arabic text and position it with the same CSS as the form.
// Copy computed styles so the SVG snapshot has no external stylesheet dependencies.
async function renderPage(element, scale) {
  const clone = element.cloneNode(true);
  const originals = [element, ...element.querySelectorAll('*')];
  const copies = [clone, ...clone.querySelectorAll('*')];
  originals.forEach((source, index) => {
    const style = getComputedStyle(source);
    for (const property of style) copies[index].style.setProperty(property, style.getPropertyValue(property));
  });
  await Promise.all([...clone.querySelectorAll('img')].map(async (image) => {
    const source = image.getAttribute('src');
    if (!source || source.startsWith('data:')) return;
    try {
      const response = await fetch(new URL(source, window.location.href).href);
      if (!response.ok) throw new Error('Logo asset could not be loaded.');
      const blob = await response.blob();
      const dataUrl = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(blob); });
      image.setAttribute('src', dataUrl);
      await image.decode();
    } catch { /* Keep the normal source for the live preview if an asset cannot be inlined. */ }
  }));
  const width = Math.ceil(element.getBoundingClientRect().width);
  const height = Math.ceil(element.getBoundingClientRect().height);
  clone.style.margin = '0';
  clone.style.width = `${width}px`;
  clone.style.boxShadow = 'none';
  clone.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
  const markup = new XMLSerializer().serializeToString(clone);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><foreignObject width="100%" height="100%">${markup}</foreignObject></svg>`;
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await img.decode();
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(width * scale); canvas.height = Math.ceil(height * scale);
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff'; context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(img, 0, 0, canvas.width, canvas.height);
  return { data: canvas.toDataURL('image/png'), width, height };
}

export async function downloadContractPdf(contract, options = {}) {
  const element = document.getElementById(options.elementId || 'contract-printable-document');
  if (!element) throw new Error('Printable contract not found.');
  await document.fonts.ready;
  const pdf = await PDFDocument.create();
  const pages = element.querySelectorAll('.contract-page');
  for (const source of pages) {
    const snapshot = await renderPage(source, options.scale || 2.5);
    const image = await pdf.embedPng(snapshot.data);
    const page = pdf.addPage([841.89, 595.28]);
    const margin = 11.34;
    const ratio = Math.min((page.getWidth() - margin * 2) / snapshot.width, (page.getHeight() - margin * 2) / snapshot.height);
    const width = snapshot.width * ratio, height = snapshot.height * ratio;
    page.drawImage(image, { x: margin, y: page.getHeight() - margin - height, width, height });
  }
  const url = URL.createObjectURL(new Blob([await pdf.save()], { type: 'application/pdf' }));
  const link = document.createElement('a');
  link.href = url; link.download = options.filename || `${contract.contract_number || 'contract'}.pdf`;
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

// Print only the existing contract snapshots, excluding all dashboard layout.
export async function printContract() {
  const element = document.getElementById('contract-printable-document');
  if (!element) throw new Error('Printable contract not found.');
  await document.fonts.ready;
  const snapshots = [];
  for (const page of element.querySelectorAll('.contract-page')) snapshots.push(await renderPage(page, 2.5));
  const frame = document.createElement('iframe');
  frame.title = 'Contract print';
  frame.style.cssText = 'position:fixed;left:-10000px;top:0;width:1120px;height:800px;border:0;';
  const loaded = new Promise(resolve => { frame.onload = resolve; });
  frame.srcdoc = `<!doctype html><html><head><title>Contract</title><style>
    @page { size: A4 landscape; margin: 4mm; }
    html, body { margin: 0; padding: 0; }
    .page { width: 289mm; height: 202mm; break-after: page; overflow: hidden; }
    .page:last-child { break-after: auto; }
    img { display: block; }
  </style></head><body>${snapshots.map(snapshot => {
    const ratio = Math.min(289 / snapshot.width, 202 / snapshot.height);
    return `<div class="page"><img src="${snapshot.data}" style="width:${snapshot.width * ratio}mm;height:${snapshot.height * ratio}mm" /></div>`;
  }).join('')}</body></html>`;
  document.body.appendChild(frame);
  try {
    await loaded;
    await Promise.all([...frame.contentDocument.images].map(image => image.decode()));
    frame.contentWindow.addEventListener('afterprint', () => frame.remove(), { once: true });
    frame.contentWindow.focus();
    frame.contentWindow.print();
  } catch (error) { frame.remove(); throw error; }
}
