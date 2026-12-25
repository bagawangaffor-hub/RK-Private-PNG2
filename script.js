/**
 * Car Insurance Renewal Quote Generator - Interactive Script
 * Art of Secure Template Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initial Insurers State matching reference quote image
  const defaultInsurers = [
    {
      name: 'ICICI Lombard',
      idv: 1100000,
      comp: 16727,
      zeroDep: 6372,
      consumables: 1357,
      engineProtect: 1947,
      rsa: 235,
      combo: 26638
    },
    {
      name: 'Liberty',
      idv: 1085000,
      comp: 15885,
      zeroDep: 6195,
      consumables: 1298,
      engineProtect: 1876,
      rsa: 294,
      combo: 25548
    },
    {
      name: 'TATA AIG',
      idv: 1110000,
      comp: 17169,
      zeroDep: 6667,
      consumables: 1416,
      engineProtect: 2030,
      rsa: 235,
      combo: 27517
    },
    {
      name: 'Bajaj General',
      idv: 1095000,
      comp: 16196,
      zeroDep: 6254,
      consumables: 1239,
      engineProtect: 1888,
      rsa: 207,
      combo: 25784
    },
    {
      name: 'HDFC ERGO',
      idv: 1090000,
      comp: 16505,
      zeroDep: 6490,
      consumables: 1392,
      engineProtect: 1982,
      rsa: 266,
      combo: 26635
    }
  ];

  let insurers = JSON.parse(JSON.stringify(defaultInsurers));
  let bestPriceIndex = 1; // Liberty index default
  let zoomScale = 1.0;

  // Formatting helper: ₹11,00,000 (Indian Number System)
  function formatINR(val) {
    if (isNaN(val) || val === '' || val === null) return '₹0';
    const num = Math.round(Number(val));
    return '₹' + num.toLocaleString('en-IN');
  }

  // Bind simple text input fields to render DOM targets
  const textBindings = [
    { inputId: 'quoteNo', renderId: 'renderQuoteNo' },
    { inputId: 'quoteDate', renderId: 'renderQuoteDate' },
    { inputId: 'brandWebsite', renderId: 'renderBrandWebsite' },
    { inputId: 'brandTagline', renderId: 'renderBrandTagline' },
    { inputId: 'brandTagline', renderId: 'renderBrandTaglineBottom' },
    { inputId: 'whatsappContact', renderId: 'renderWhatsappContact' },
    { inputId: 'customerName', renderId: 'renderCustomerName' },
    { inputId: 'vehicleModel', renderId: 'renderVehicleModel' },
    { inputId: 'regNumber', renderId: 'renderRegNumber' },
    { inputId: 'expiryDate', renderId: 'renderExpiryDate' },
    { inputId: 'daysLeft', renderId: 'renderDaysLeft' },
    { inputId: 'ncbDisclaimer', renderId: 'renderNcbDisclaimer' },
    { inputId: 'noticeLeftText', renderId: 'renderNoticeLeft' },
    { inputId: 'noticeRightText', renderId: 'renderNoticeRight' },
    { inputId: 'ctaButtonMain', renderId: 'renderCtaBtnMain' },
    { inputId: 'ctaButtonSub', renderId: 'renderCtaBtnSub' },
    { inputId: 'legalDisclaimer', renderId: 'renderLegalDisclaimer' }
  ];

  // Setup basic input bindings
  textBindings.forEach(({ inputId, renderId }) => {
    const inputEl = document.getElementById(inputId);
    const renderEl = document.getElementById(renderId);
    if (inputEl && renderEl) {
      inputEl.addEventListener('input', () => {
        renderEl.textContent = inputEl.value;
      });
    }
  });

  // NCB & GST Controls
  const ncbPercentInput = document.getElementById('ncbPercent');
  const ncbSavingsInput = document.getElementById('ncbSavings');
  const gstRateInput = document.getElementById('gstRate');
  const autoCalcCheckbox = document.getElementById('autoCalcTotals');
  const bestInsurerSelect = document.getElementById('bestInsurerSelect');

  ncbPercentInput.addEventListener('input', () => {
    document.getElementById('renderNcbPercent').textContent = ncbPercentInput.value + '%';
    updateCompSubtext();
  });

  ncbSavingsInput.addEventListener('input', () => {
    document.getElementById('renderNcbSavings').textContent = formatINR(ncbSavingsInput.value);
  });

  gstRateInput.addEventListener('input', () => {
    updateCompSubtext();
  });

  autoCalcCheckbox.addEventListener('change', () => {
    recalculateAllTotals();
  });

  function updateCompSubtext() {
    const ncb = ncbPercentInput.value;
    const gst = gstRateInput.value;
    document.getElementById('compSubtext').textContent = `After ${ncb}% NCB*, incl. ${gst}% GST`;
  }

  // Render Insurers Editor Form Controls in Left Panel
  function renderInsurersForm() {
    const container = document.getElementById('insurersFormContainer');
    container.innerHTML = '';

    // Also populate best price select options
    bestInsurerSelect.innerHTML = '';

    insurers.forEach((ins, idx) => {
      // Add select option
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = ins.name;
      if (idx === bestPriceIndex) opt.selected = true;
      bestInsurerSelect.appendChild(opt);

      // Create editor card
      const card = document.createElement('div');
      card.className = 'insurer-edit-card';
      card.innerHTML = `
        <div class="insurer-edit-header">
          <h4>Col ${idx + 1}: ${ins.name}</h4>
          ${idx === bestPriceIndex ? '<span class="best-price-badge">Best Price</span>' : ''}
        </div>
        <div class="form-group" style="margin-bottom:0.4rem;">
          <label>Insurer Name</label>
          <input type="text" class="ins-field" data-index="${idx}" data-field="name" value="${ins.name}">
        </div>
        <div class="form-grid-2" style="margin-bottom:0.4rem;">
          <div class="form-group">
            <label>IDV (₹)</label>
            <input type="number" class="ins-field" data-index="${idx}" data-field="idv" value="${ins.idv}">
          </div>
          <div class="form-group">
            <label>Comp Premium (₹)</label>
            <input type="number" class="ins-field" data-index="${idx}" data-field="comp" value="${ins.comp}">
          </div>
        </div>
        <div class="form-grid-2" style="margin-bottom:0.4rem;">
          <div class="form-group">
            <label>Zero Dep (₹)</label>
            <input type="number" class="ins-field" data-index="${idx}" data-field="zeroDep" value="${ins.zeroDep}">
          </div>
          <div class="form-group">
            <label>Consumables (₹)</label>
            <input type="number" class="ins-field" data-index="${idx}" data-field="consumables" value="${ins.consumables}">
          </div>
        </div>
        <div class="form-grid-2" style="margin-bottom:0.4rem;">
          <div class="form-group">
            <label>Engine Protect (₹)</label>
            <input type="number" class="ins-field" data-index="${idx}" data-field="engineProtect" value="${ins.engineProtect}">
          </div>
          <div class="form-group">
            <label>RSA (₹)</label>
            <input type="number" class="ins-field" data-index="${idx}" data-field="rsa" value="${ins.rsa}">
          </div>
        </div>
        <div class="form-group">
          <label>Combo Premium (₹)</label>
          <input type="number" class="ins-field" data-index="${idx}" data-field="combo" value="${ins.combo}" ${autoCalcCheckbox.checked ? 'readonly style="opacity:0.75;"' : ''}>
        </div>
      `;

      container.appendChild(card);
    });

    // Attach listeners to dynamic fields
    const fields = container.querySelectorAll('.ins-field');
    fields.forEach(field => {
      field.addEventListener('input', (e) => {
        const idx = parseInt(e.target.getAttribute('data-index'), 10);
        const fld = e.target.getAttribute('data-field');
        const val = fld === 'name' ? e.target.value : parseFloat(e.target.value) || 0;

        insurers[idx][fld] = val;

        if (autoCalcCheckbox.checked && fld !== 'name' && fld !== 'combo' && fld !== 'idv') {
          // Auto-calculate combo = comp + zeroDep + consumables + engineProtect + rsa
          insurers[idx].combo = insurers[idx].comp + insurers[idx].zeroDep + insurers[idx].consumables + insurers[idx].engineProtect + insurers[idx].rsa;
          // Update corresponding combo input field
          const comboInput = container.querySelector(`.ins-field[data-index="${idx}"][data-field="combo"]`);
          if (comboInput) comboInput.value = insurers[idx].combo;
        }

        renderTablePreview();
      });
    });
  }

  bestInsurerSelect.addEventListener('change', (e) => {
    bestPriceIndex = parseInt(e.target.value, 10);
    renderInsurersForm();
    renderTablePreview();
  });

  function recalculateAllTotals() {
    if (autoCalcCheckbox.checked) {
      insurers.forEach((ins) => {
        ins.combo = (ins.comp || 0) + (ins.zeroDep || 0) + (ins.consumables || 0) + (ins.engineProtect || 0) + (ins.rsa || 0);
      });
    }
    renderInsurersForm();
    renderTablePreview();
  }

  document.getElementById('recalculateBtn').addEventListener('click', recalculateAllTotals);

  // Render Live Comparison Table in Right Card Stage
  function renderTablePreview() {
    const table = document.querySelector('.quote-table');
    if (!table) return;

    // Render Best Price Badges Row
    const headerCols = table.querySelectorAll('.best-price-row .insurer-header-col');
    headerCols.forEach((col, i) => {
      if (i === bestPriceIndex) {
        col.innerHTML = '<div class="best-price-badge">Best price</div>';
      } else {
        col.innerHTML = '';
      }
    });

    // Render Insurer Titles Row
    const titleCells = table.querySelectorAll('.insurer-names-row .insurer-title-cell');
    titleCells.forEach((cell, i) => {
      if (insurers[i]) {
        cell.textContent = insurers[i].name;
        if (i === bestPriceIndex) {
          cell.classList.add('best-selected');
        } else {
          cell.classList.remove('best-selected');
        }
      }
    });

    // Render IDV Row
    const idvCells = table.querySelectorAll('.idv-row .val-cell');
    idvCells.forEach((cell, i) => {
      if (insurers[i]) {
        cell.textContent = formatINR(insurers[i].idv);
        cell.classList.toggle('best-selected', i === bestPriceIndex);
      }
    });

    // Render Comprehensive Policy Premium Row
    const compCells = table.querySelectorAll('.comp-premium-row .val-cell');
    compCells.forEach((cell, i) => {
      if (insurers[i]) {
        cell.textContent = formatINR(insurers[i].comp);
        cell.classList.toggle('highlight-gold', i === bestPriceIndex);
      }
    });

    // Render Add-ons Rows
    const addonRows = [
      { selector: '.addon-row:nth-of-type(3)', field: 'zeroDep' },
      { selector: '.addon-row:nth-of-type(4)', field: 'consumables' },
      { selector: '.addon-row:nth-of-type(5)', field: 'engineProtect' },
      { selector: '.addon-row:nth-of-type(6)', field: 'rsa' }
    ];

    addonRows.forEach(({ selector, field }) => {
      const rowCells = table.querySelectorAll(`${selector} .val-cell`);
      rowCells.forEach((cell, i) => {
        if (insurers[i]) {
          cell.textContent = formatINR(insurers[i][field]);
          cell.classList.toggle('best-selected', i === bestPriceIndex);
        }
      });
    });

    // Render Combo Premium Row
    const comboCells = table.querySelectorAll('.combo-premium-row .val-cell');
    comboCells.forEach((cell, i) => {
      if (insurers[i]) {
        cell.textContent = formatINR(insurers[i].combo);
        if (i === bestPriceIndex) {
          cell.className = 'val-cell combo-gold-cell bold dark-text';
        } else {
          cell.className = 'val-cell combo-teal-cell bold white-text';
        }
      }
    });

    // Update CTA Gold Banner Values
    const bestInsurer = insurers[bestPriceIndex] || insurers[0];
    document.getElementById('renderCtaInsurer').textContent = bestInsurer.name;
    document.getElementById('renderCtaComboPrice').textContent = formatINR(bestInsurer.combo);
    document.getElementById('renderCtaCompPrice').textContent = formatINR(bestInsurer.comp);
  }

  // Zoom Controls Logic
  const quoteCard = document.getElementById('quoteCard');
  const zoomInBtn = document.getElementById('zoomInBtn');
  const zoomOutBtn = document.getElementById('zoomOutBtn');
  const resetZoomBtn = document.getElementById('resetZoomBtn');
  const zoomLevelText = document.getElementById('zoomLevelText');

  function updateZoom() {
    quoteCard.style.transform = `scale(${zoomScale})`;
    zoomLevelText.textContent = `${Math.round(zoomScale * 100)}%`;
  }

  zoomInBtn.addEventListener('click', () => {
    if (zoomScale < 1.6) {
      zoomScale += 0.1;
      updateZoom();
    }
  });

  zoomOutBtn.addEventListener('click', () => {
    if (zoomScale > 0.5) {
      zoomScale -= 0.1;
      updateZoom();
    }
  });

  resetZoomBtn.addEventListener('click', () => {
    zoomScale = 1.0;
    updateZoom();
  });

  // Export as High-Res PNG Button
  const exportPngBtn = document.getElementById('exportPngBtn');
  exportPngBtn.addEventListener('click', () => {
    const originalTransform = quoteCard.style.transform;
    exportPngBtn.disabled = true;
    exportPngBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin">
        <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
      </svg>
      Generating High-Res PNG...
    `;

    // Reset zoom temporary for exact measurement
    quoteCard.style.transform = 'none';

    // Call html2canvas with scale 3 for ultra-crisp resolution
    html2canvas(quoteCard, {
      scale: 3,
      useCORS: true,
      allowTaint: true,
      backgroundColor: null,
      logging: false
    }).then(canvas => {
      const customerName = document.getElementById('customerName').value.trim() || 'Quote';
      const cleanName = customerName.replace(/[^a-zA-Z0-9]/g, '_');
      const filename = `Car_Insurance_Renewal_${cleanName}.png`;

      const link = document.createElement('a');
      link.download = filename;
      link.href = canvas.toDataURL('image/png', 1.0);
      link.click();

      // Restore zoom & button state
      quoteCard.style.transform = originalTransform;
      exportPngBtn.disabled = false;
      exportPngBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Export High-Res PNG
      `;
    }).catch(err => {
      console.error('Export PNG failed:', err);
      alert('Failed to generate PNG image. Please try again.');
      quoteCard.style.transform = originalTransform;
      exportPngBtn.disabled = false;
      exportPngBtn.innerHTML = `Export High-Res PNG`;
    });
  });

  // Initial render calls
  renderInsurersForm();
  renderTablePreview();
});
