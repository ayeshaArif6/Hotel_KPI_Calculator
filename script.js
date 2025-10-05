const fmtCurrency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const fmtPercent2 = new Intl.NumberFormat('en-US', { style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 });

const $ = (id) => document.getElementById(id);


const inputs = {
  roomsTotal: $('roomsTotal'),
  roomsSold: $('roomsSold'),
  revenue: $('revenue'),
};


const outputs = {
  occupancy: $('occupancy'),
  adr: $('adr'),
  revpar: $('revpar'),
};


const errors = {
  roomsTotal: $('err-roomsTotal'),
  roomsSold: $('err-roomsSold'),
  revenue: $('err-revenue'),
};


const globalWarn = $('globalWarn');

function parseRawNumber(v) {
 
  const n = Number(v);
  return Number.isFinite(n) ? n : NaN;
}


function validate() {
  const rtRaw = parseRawNumber(inputs.roomsTotal.value);
  const rsRaw = parseRawNumber(inputs.roomsSold.value);
  const revRaw = parseRawNumber(inputs.revenue.value);


  Object.values(errors).forEach((el) => (el.textContent = ''));
  globalWarn.hidden = true;


  if (!Number.isNaN(rtRaw) && rtRaw < 0) errors.roomsTotal.textContent = 'Value cannot be negative.';
  if (!Number.isNaN(rsRaw) && rsRaw < 0) errors.roomsSold.textContent = 'Value cannot be negative.';
  if (!Number.isNaN(revRaw) && revRaw < 0) errors.revenue.textContent = 'Value cannot be negative.';


  if (!Number.isNaN(rtRaw) && !Number.isNaN(rsRaw) && rtRaw >= 0 && rsRaw >= 0 && rsRaw > rtRaw) {
    globalWarn.hidden = false;
  }
}


function sanitizeForMath(v) {
  const n = Number(v);
  if (!isFinite(n) || isNaN(n) || n < 0) return 0;
  return n;
}

function computeAndRender() {

  validate();

  const totalRooms = sanitizeForMath(inputs.roomsTotal.value);
  const roomsSold = sanitizeForMath(inputs.roomsSold.value);
  const revenue = sanitizeForMath(inputs.revenue.value);

 
  if (totalRooms === 0) {
    outputs.occupancy.textContent = 'N/A';
  } else {
    const occ = roomsSold / totalRooms;
    outputs.occupancy.textContent = fmtPercent2.format(occ);
  }

  if (roomsSold === 0) {
    outputs.adr.textContent = 'N/A';
  } else {
    const adr = revenue / roomsSold;
    outputs.adr.textContent = fmtCurrency.format(adr);
  }

 
  if (totalRooms === 0) {
    outputs.revpar.textContent = 'N/A';
  } else {
    const revpar = revenue / totalRooms;
    outputs.revpar.textContent = fmtCurrency.format(revpar);
  }
}


['input', 'change'].forEach((evt) => {
  Object.values(inputs).forEach((el) => el.addEventListener(evt, computeAndRender));
});

$('resetBtn').addEventListener('click', () => {
  Object.values(inputs).forEach((el) => (el.value = ''));
  Object.values(errors).forEach((el) => (el.textContent = ''));
  globalWarn.hidden = true;
  computeAndRender();
  inputs.roomsTotal.focus();
});


computeAndRender();
