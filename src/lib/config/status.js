/** Peta kode status -> warna Badge. Label dari i18n `st.<grup>.<kode>`. */
/** @type {Record<string, 'neutral'|'primary'|'accent'|'success'|'warning'|'danger'|'info'>} */
export const WO_TONE = { masuk: 'neutral', dikerjakan: 'primary', menunggu: 'warning', selesai: 'success' };
export const STOCK_TONE = { habis: 'danger', menipis: 'warning', aman: 'success' };
export const NOTA_TONE = { lunas: 'success', dp: 'warning', belum: 'danger' };
export const GARANSI_TONE = { aktif: 'success', segera: 'warning', habis: 'neutral', klaim: 'accent' };
export const FREON_TONE = { r134a: 'neutral', r1234yf: 'accent' };
