import { TbActivityHeartbeat, TbAmbulance, TbBandage, TbBuildingBank, TbBuildingHospital, TbCalendarPin, TbDisabled, TbFileInvoice, TbFileText, TbFirstAidKit, TbGrave, TbGrave2, TbListNumbers, TbUser, TbUsers } from 'react-icons/tb'

// --- date parser (core function) ---
// parses any date input (api string, iso, or date object) into a valid date object
export const parseToDate = (dateInput) => {
  if (!dateInput) return null;

  // return immediately if it's already a valid date object
  if (dateInput instanceof Date && !isNaN(dateInput.getTime())) {
    return dateInput;
  }

  // handle api string format with slashes (e.g., "09/01/2025 19:54" or "09/01/2025")
  if (typeof dateInput === 'string' && dateInput.includes('/')) {
    const parts = dateInput.split(' ');
    const datePart = parts[0];
    const timePart = parts[1] || '00:00'; // default to 00:00 if time is missing
    
    const [day, month, year] = datePart.split('/');
    const [hour, minute] = timePart.split(':');
    
    // year, monthindex (0-11), day, hour, minute
    const parsed = new Date(year, month - 1, day, hour || 0, minute || 0);
    return isNaN(parsed.getTime()) ? null : parsed;
  }

  // fallback for other standard string formats (like iso)
  const parsed = new Date(dateInput);
  return isNaN(parsed.getTime()) ? null : parsed;
};


// --- date formatters (ui representation) ---

// output: 21/01/2025 (only for API)
export const formatDateApi = (dateInput) => {
  const date = parseToDate(dateInput);
  if (!date) return ''; // Khusus API biasanya butuh string kosong kalau null
  
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear(); // 4 digit tahun
  
  return `${day}/${month}/${year}`;
};

// output: 21/01/25
export const formatDateShort = (dateInput) => {
  const date = parseToDate(dateInput);
  if (!date) return '-';
  
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = String(date.getFullYear()).slice(-2);
  
  return `${day}/${month}/${year}`;
};

// output: 21 jan 2025
export const formatDateMedium = (dateInput) => {
  const date = parseToDate(dateInput);
  if (!date) return '-';
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
};

// output: 21 januari 2025
export const formatDateLong = (dateInput) => {
  const date = parseToDate(dateInput);
  if (!date) return '-';
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
};

// output: senin, 21 januari 2025
export const formatDateFull = (dateInput) => {
  const date = parseToDate(dateInput);
  if (!date) return 'Pilih Tanggal'; // custom fallback text for empty inputs
  return new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
};

// output: 10.56 pm, des 17, 2025
export const formatDateTime = (dateInput) => {
  const date = parseToDate(dateInput);
  if (!date) return '-';

  const hour = date.getHours();
  const minute = String(date.getMinutes()).padStart(2, '0');
  const ampm = hour >= 12 ? 'pm' : 'am';
  const hourNum = hour % 12 || 12; // convert 0 to 12 for 12-hour format

  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des'];
  const shortMonth = monthNames[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();

  return `${hourNum}.${minute} ${ampm}, ${shortMonth} ${day}, ${year}`;
};


// --- other utilities ---

// formats number to idr currency
export const formatRupiah = (amount) => {
  if (amount === undefined || amount === null) return 'Rp 0';
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
};

// strips html tags from a string
export const stripHtml = (htmlString) => {
  if (!htmlString) return '-';
  return htmlString.replace(/<[^>]+>/g, '').trim();
};

// converts object keys from snake_case to camelcase
export const keysToCamelCase = (obj) => {
  if (!obj) return {};
  const toCamelCase = (str) => str.toLowerCase().replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [toCamelCase(key), value])
  );
};

// change text to upper
export const textToUpper = (text) => {
  if (!text) return '-';
  if (typeof text === 'string') {
    return text.toUpperCase();
  }
  return text;
};

// for error massage from api when send otorize data
export const formatErrorMessage = (htmlString) => {
  if (!htmlString) return 'Terjadi kesalahan sistem'
  let cleanText = htmlString.replace(/<br\s*[\/]?>/gi, '\n')
  cleanText = cleanText.replace(/<\/?div[^>]*>/gi, '\n')
  cleanText = cleanText.replace(/<[^>]+>/g, '')
  return cleanText.trim().replace(/\n\s*\n/g, '\n')
};

// icon getter helper
export const getIconForLabel = (label) => {
  const lowerLabel = label.toLowerCase()
  if (lowerLabel.includes('tl')) return TbFileInvoice
  if (lowerLabel.includes('cidera') || lowerLabel.includes('cedera')) return TbActivityHeartbeat
  if (lowerLabel.includes('pemohon')) return TbUsers
  if (lowerLabel.includes('rs') || lowerLabel.includes('rumah sakit')) return TbBuildingHospital
  if (lowerLabel.includes('tgl') || lowerLabel.includes('tanggal')) return TbCalendarPin
  if (lowerLabel.includes('pengajuan')) return TbFileText

  if (lowerLabel.includes('luka')) return TbBandage
  if (lowerLabel.includes('meninggal')) return TbGrave
  if (lowerLabel.includes('ambulance')) return TbAmbulance
  if (lowerLabel.includes('p3k')) return TbFirstAidKit
  if (lowerLabel.includes('cacat')) return TbDisabled
  if (lowerLabel.includes('penguburan')) return TbGrave2

  if (lowerLabel.includes('bank')) return TbBuildingBank
  if (lowerLabel.includes('rekening')) return TbListNumbers
  if (lowerLabel.includes('pemilik')) return TbUser
  return TbFileText; // default
};

export const getColorClassForLabel = (label) => {
  const lowerLabel = label.toLowerCase()
  if (lowerLabel.includes('luka')) return 'green'
  if (lowerLabel.includes('meninggal')) return 'purple'
  if (lowerLabel.includes('ambulance')) return 'blue'
  if (lowerLabel.includes('p3k')) return 'red'
  if (lowerLabel.includes('cacat')) return 'yellow'
  if (lowerLabel.includes('penguburan')) return 'mocca'
  return 'red'
}
