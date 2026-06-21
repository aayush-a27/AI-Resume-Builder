export async function downloadResumePdf(element, filename = 'resume.pdf') {
  if (!element) throw new Error('Resume preview was not found.');

  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
    import('html2canvas'),
    import('jspdf'),
  ]);

  // ── 1. Wait for all fonts to be fully loaded ──────────────────────
  // Without this, html2canvas may capture with fallback font metrics,
  // causing text to render at wrong widths and overlap.
  await document.fonts.ready;

  // ── 2. Clone the element into an off-screen container ─────────────
  // The live preview sits inside a `transform: scale(.66)` parent.
  // html2canvas reads getBoundingClientRect() which returns the
  // *visually transformed* size (66% of real), but the DOM layout is
  // at full 210mm width. This mismatch makes html2canvas render into
  // a canvas that is too small → text elements pile on top of each
  // other.  By cloning into an un-transformed, off-screen container
  // we give html2canvas a pixel-perfect, full-size source.
  const clone = element.cloneNode(true);

  // Remove any properties that could interfere with capture
  clone.style.overflow = 'visible';       // un-clip content
  clone.style.width = '210mm';            // explicit A4 width
  clone.style.minHeight = 'auto';         // let content dictate height
  clone.style.boxShadow = 'none';         // drop decorative shadow
  clone.style.transform = 'none';         // clear any inherited transform

  // Off-screen wrapper: positioned off-viewport so it's invisible to
  // the user but fully rendered by the browser (unlike display:none).
  const wrapper = document.createElement('div');
  wrapper.setAttribute('aria-hidden', 'true');
  Object.assign(wrapper.style, {
    position: 'fixed',
    left: '-9999px',
    top: '0',
    width: '210mm',
    zIndex: '-1000',
    background: '#ffffff',
    // Prevent the wrapper from scrolling the page
    overflow: 'visible',
    pointerEvents: 'none',
  });
  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  // Small delay to let the browser lay out the cloned DOM
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

  // ── 3. Capture with html2canvas ───────────────────────────────────
  const canvas = await html2canvas(clone, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
    // Tell html2canvas the true viewport width so media-queries and
    // percentage-based layouts resolve correctly
    windowWidth: clone.scrollWidth,
    windowHeight: clone.scrollHeight,
  });

  // ── 4. Clean up the off-screen clone ──────────────────────────────
  document.body.removeChild(wrapper);

  // ── 5. Build the PDF with automatic page breaks ───────────────────
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();   // 210
  const pageHeight = pdf.internal.pageSize.getHeight();  // 297

  // Convert A4 page height to canvas-pixel height
  const pageHeightPx = Math.floor((canvas.width * pageHeight) / pageWidth);
  const totalPages = Math.ceil(canvas.height / pageHeightPx);

  for (let page = 0; page < totalPages; page++) {
    if (page > 0) pdf.addPage();

    const sliceHeight = Math.min(pageHeightPx, canvas.height - page * pageHeightPx);

    // Temporary canvas for this page slice
    const pageCanvas = document.createElement('canvas');
    pageCanvas.width = canvas.width;
    pageCanvas.height = pageHeightPx;

    const ctx = pageCanvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
    ctx.drawImage(
      canvas,
      0, page * pageHeightPx,           // source x, y
      canvas.width, sliceHeight,         // source w, h
      0, 0,                              // dest x, y
      canvas.width, sliceHeight,         // dest w, h
    );

    const imgData = pageCanvas.toDataURL('image/jpeg', 0.98);
    pdf.addImage(imgData, 'JPEG', 0, 0, pageWidth, pageHeight);
  }

  pdf.save(filename);
}
