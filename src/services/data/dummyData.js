// static options for the status dropdown filter
export const STATIC_STATUS_OPTIONS_OTORISASI = [
  { value: 'REG_PROSES', label: 'REGISTER - AKAN DIPROSES' },
  { value: 'REG_SEMUA', label: 'REGISTER - SEMUA' },
  { isSeparator: true },
  { value: 'JR_VERIF', label: 'JRCare - HASIL VERIFIKASI' },
  { value: 'JR_MAB', label: 'JRCare - HASIL MAB' },
  { isSeparator: true },
  { value: 'AJU_PROSES', label: 'PENGAJUAN - AKAN DIPROSES' },
  { value: 'AJU_SEMUA', label: 'PENGAJUAN - SEMUA' },
]

export const STATIC_STATUS_OPTIONS_APPROVAL = [
  { value: 'GL_OTORISASI', label: 'GL - OTORISASI' },
  { value: 'GL_SEMUA', label: 'GL - SEMUA' },
  { isSeparator: true },
  { value: 'REG_PROSES', label: 'REGISTER - AKAN DIPROSES' },
  { value: 'REG_SEMUA', label: 'REGISTER - SEMUA' },
  { isSeparator: true },
  { value: 'JR_VERIF', label: 'JRCare - HASIL VERIFIKASI' },
  { value: 'JR_MAB', label: 'JRCare - HASIL MAB' },
  { isSeparator: true },
  { value: 'AJU_PROSES', label: 'PENGAJUAN - AKAN DIPROSES' },
  { value: 'AJU_SEMUA', label: 'PENGAJUAN - SEMUA' },
]

// dummy data
export const DUMMY_JRCARE = [
  { id: 'jr1', registerId: '0100-2025-001371', startDate: '20/01/25', endDate: '21/01/25', badgeCode: 'LL', name: 'MUHAMMAD ABDUL HARIS', lastAction: 'Pengajuan Selain Penerbitan Surat Jaminan', status: 'Proses Konfirmasi' },
  { id: 'jr2', registerId: '0100-2025-001372', startDate: '18/01/25', endDate: '19/01/25', badgeCode: 'MD', name: 'BUDI SANTOSO', lastAction: 'Verifikasi Berkas', status: 'Selesai' }
]

export const DUMMY_PENGAJUAN = [
  { id: 'aju1', registerId: '2-010-00-02-00-11-2025', date: '20/01/25', badgeCode: 'LL', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Proses Verifikasi JRCare', status: 'ditolak', pembayaran: '', showProses: false },
  { id: 'aju2', registerId: '0100-2025-001371', date: '21/01/25', badgeCode: 'LL', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'proses', pembayaran: '', showProses: true },
  { id: 'aju3', registerId: '0100-2025-001371', date: '23/01/25', badgeCode: 'MD', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'proses', pembayaran: 'DIBAYAR', showProses: true },
  { id: 'aju4', registerId: '0100-2025-001371', date: '23/01/25', badgeCode: 'MD', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'proses', pembayaran: 'DIBAYAR', showProses: true },
  { id: 'aju5', registerId: '0100-2025-001371', date: '23/01/25', badgeCode: 'MD', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'proses', pembayaran: 'DIBAYAR', showProses: true },
  { id: 'aju6', registerId: '0100-2025-001371', date: '23/01/25', badgeCode: 'MD', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'proses', pembayaran: 'DIBAYAR', showProses: true },
  { id: 'aju7', registerId: '0100-2025-001371', date: '23/01/25', badgeCode: 'MD', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'proses', pembayaran: 'DIBAYAR', showProses: true },
  { id: 'aju8', registerId: '0100-2025-001371', date: '23/01/25', badgeCode: 'MD', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'proses', pembayaran: 'DIBAYAR', showProses: true },
  { id: 'aju9', registerId: '0100-2025-001371', date: '23/01/25', badgeCode: 'MD', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'proses', pembayaran: 'DIBAYAR', showProses: true },
  { id: 'aju10', registerId: '0100-2025-001371', date: '23/01/25', badgeCode: 'MD', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'proses', pembayaran: 'DIBAYAR', showProses: true },
  { id: 'aju11', registerId: '0100-2025-001371', date: '23/01/25', badgeCode: 'MD', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'proses', pembayaran: 'DIBAYAR', showProses: true },
  { id: 'aju12', registerId: '2-010-00-02-00-11-2026', date: '25/01/25', badgeCode: 'MD', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'selesai', pembayaran: 'DIBAYAR', showProses: false },
  { id: 'aju13', registerId: '2-010-00-02-00-11-2026', date: '25/01/25', badgeCode: 'MD', namaKorban: 'MUHAMMAD ABDUL HARIS', pemohon: 'ADIT', statusProses: 'Menunggu Persetujuan', status: 'selesai', pembayaran: 'DIBAYAR', showProses: false },
]

export const DUMMY_GL = [
  { id: 'gl1', registerId: '0200-2026-000012-00', date: '14/01/2026', name: 'MUHAMMAD ABDUL HARIS', loket: '0200001', noSurat: 'PL/R/0200/010/GL/2026', hospitalName: 'RSUD TANAH ABANG, JKT PUSAT', usedAmount: 10000000, totalLimit: 21500000, status: 'Jaminan Terbit', showProses: false },
  { id: 'gl2', registerId: '0200-2026-000012-00', date: '14/01/2026', name: 'MUHAMMAD ABDUL HARIS', loket: '0200001', noSurat: 'PL/R/0200/010/GL/2026', hospitalName: 'RSUD TANAH ABANG, JKT PUSAT', usedAmount: 10000000, totalLimit: 21500000, status: 'Jaminan Terbit', showProses: true },
  { id: 'gl3', registerId: '0200-2026-000012-00', date: '14/01/2026', name: 'MUHAMMAD ABDUL HARIS', loket: '0200001', noSurat: 'PL/R/0200/010/GL/2026', hospitalName: 'RSUD TANAH ABANG, JKT PUSAT', usedAmount: 10000000, totalLimit: 21500000, status: 'Jaminan Terbit', showProses: false },
  { id: 'gl4', registerId: '0200-2026-000012-04', date: '15/01/2026', name: 'BAMBANG SUBAGYO', loket: '0200002', noSurat: 'PL/R/0200/010/GL/2026', hospitalName: 'RSUD TARAKAN', usedAmount: 5000000, totalLimit: 15000000, status: 'Jaminan Terbit', showProses: false },
  { id: 'gl5', registerId: '0200-2026-000012-05', date: '16/01/2026', name: 'RIDHO ASKARA', loket: '0200003', noSurat: 'PL/R/0200/010/GL/2026', hospitalName: 'RS PERTAMINA', usedAmount: 2000000, totalLimit: 20000000, status: 'Jaminan Terbit', showProses: false },
  { id: 'gl6', registerId: '0200-2026-000012-06', date: '17/01/2026', name: 'KORBAN LL', loket: '0200001', noSurat: 'PL/R/0200/010/GL/2026', hospitalName: 'RSUD TANAH ABANG', usedAmount: 0, totalLimit: 21500000, status: 'Pending', showProses: true },
  { id: 'gl7', registerId: '0200-2026-000012-07', date: '18/01/2026', name: 'LINDA MARINA', loket: '0200001', noSurat: 'PL/R/0200/010/GL/2026', hospitalName: 'RS SILOAM', usedAmount: 15000000, totalLimit: 21500000, status: 'Jaminan Terbit', showProses: false },
  { id: 'gl8', registerId: '0200-2026-000012-08', date: '19/01/2026', name: 'RIZKA UTOMO', loket: '0200001', noSurat: 'PL/R/0200/010/GL/2026', hospitalName: 'RS PELNI', usedAmount: 21500000, totalLimit: 21500000, status: 'Limit Habis', showProses: false },
  { id: 'gl9', registerId: '0200-2026-000012-09', date: '20/01/2026', name: 'DIAN ANDIRA', loket: '0200001', noSurat: 'PL/R/0200/010/GL/2026', hospitalName: 'RSUD TANAH ABANG', usedAmount: 1000000, totalLimit: 21500000, status: 'Jaminan Terbit', showProses: false },
]

export const DUMMY_ITEMS_DISPOSISI = [
  { id: 1, role: 'KC', action: 'TERBIT', date: '9:15 AM, April 9, 2025', status: 'completed' },
  { id: 2, role: 'KP', action: 'TERJAMIN, TERBIT GL', date: '12:20 PM, April 12, 2025', status: 'completed' },
  { id: 3, role: 'KPS', action: 'TERBIT', date: '07:00 AM, April 13, 2025', status: 'current' },
  { id: 4, role: 'FO', action: 'PROSES', date: '09:20 AM, April 12, 2025', status: 'pending' },
]