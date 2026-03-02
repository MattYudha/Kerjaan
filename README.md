# Otorisasi Mobile

Mobile UI for PT Jasa Raharja's Santunan Online Authorization Application.

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS v4

## Pages Implemented

### 1. Authentication & Main Pages

- **LoginFlow** (`/pages/LoginFlow.jsx`)
  - Welcome screen with Jasa Raharja branding.
  - Login form with username, password, and Captcha verification.
  - Session verification and authentication overlays.
- **Home** (`/pages/Home.jsx`)
  - Main dashboard/landing page.
  - Header with notification panel and side menu navigation.

### 2. Approval (Persetujuan) Pages

- **ListApproval** (`/pages/approval/ListApproval.jsx`)
  - Header with notifications and side menu.
  - Search bar with filter functionality and date range picker.
  - Paginated list of approval case cards.
- **DetailApprovalGL** (`/pages/approval/DetailApprovalGL.jsx`)
  - Case detail view for Guarantee Letter (GL).
  - Displays GL case info, guarantee history, and approval action forms.
- **DetailApprovalPengajuan** (`/pages/approval/DetailApprovalPengajuan.jsx`)
  - Case detail view for Pengajuan (Submission).
  - Displays Santunan (compensation) details and specific approval forms.
- **DetailApprovalRegister** (`/pages/approval/DetailApprovalRegister.jsx`)
  - Case detail view for Register.
  - Displays temporary register data and approval processing forms.

### 3. Otorisasi (Authorization) Pages

- **ListOtorisasi** (`/pages/otorisasi/ListOtorisasi.jsx`)
  - Header with notifications and side menu.
  - Search bar with filter functionality and date range picker.
  - Paginated list of authorization case cards.
- **DetailOtorisasiPengajuan** (`/pages/otorisasi/DetailOtorisasiPengajuan.jsx`)
  - Case detail view for Pengajuan authorization.
  - Displays Santunan details and specific authorization forms/overlays.
- **DetailOtorisasiRegister** (`/pages/otorisasi/DetailOtorisasiRegister.jsx`)
  - Case detail view for Register authorization.
  - Displays temporary register data and authorization processing forms.

### 4. Data & Document Viewers

- **DataDokumen** (`/pages/DataDokumen.jsx`)
  - Document viewer with download functionality.
  - Dropdown selector to switch between document types.
  - PDF viewer with skeleton loading, zoom controls, and document pagination.
- **DataDetailPengajuan** (`/pages/DataDetailPengajuan.jsx`)
  - Viewer page for granular submission data (Data Kejadian, Data Korban, Data Perawatan).
- **DetailKelengkapanDokumenRegister** (`/pages/DetailKelengkapanDokumenRegister.jsx`)
  - Dedicated page to check and verify the completeness of Register documents.
- **DetailMAB** (`/pages/DetailMAB.jsx`)
  - Detailed view page for Manajemen Administrasi Berkas (MAB) cases.

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── assets/
│   └── react.svg
├── components/
│   ├── approval/
│   │   ├── gl/
│   │   │   ├── ApprovalCaseCardGL.jsx
│   │   │   ├── ApprovalCaseInfoCardGL.jsx
│   │   │   ├── ApprovalHistoryJaminanCard.jsx
│   │   │   ├── ApprovalOtorisasiCard.jsx
│   │   │   └── ApprovalProsesJaminanCard.jsx
│   │   ├── jrcare/
│   │   │   ├── ApprovalCaseCardJrCare.jsx
│   │   │   └── ApprovalConfirmationModalJrCare.jsx
│   │   ├── pengajuan/
│   │   │   ├── ApprovalCaseCardPengajuan.jsx
│   │   │   ├── ApprovalCaseInfoCardPengajuan.jsx
│   │   │   ├── ApprovalFormProcessPengajuan.jsx
│   │   │   ├── ApprovalSantunanCard.jsx
│   │   │   └── ApprovalStatusBadgePengajuan.jsx
│   │   └── register/
│   │       ├── ApprovalCaseCardRegister.jsx
│   │       ├── ApprovalCaseInfoCardRegister.jsx
│   │       ├── ApprovalFormProcessRegister.jsx
│   │       ├── ApprovalRegisterSementaraCard.jsx
│   │       └── ApprovalStatusBadgeRegister.jsx
│   ├── dokumen/
│   │   ├── data_dokumen/
│   │   │   └── DocumentViewer.jsx
│   │   └── detail_data_pengajuan/
│   │       ├── KejadianViewer.jsx
│   │       ├── KorbanViewer.jsx
│   │       └── PerawatanViewer.jsx
│   ├── global/
│   │   ├── ActionFeedbackOverlay.jsx
│   │   ├── AksiDokumenCard.jsx
│   │   ├── Badge.jsx
│   │   ├── BadgeStatus.jsx
│   │   ├── Button.jsx
│   │   ├── CaptchaInputField.jsx
│   │   ├── CideraDescriptionBadge.jsx
│   │   ├── CustomCheckbox.jsx
│   │   ├── CustomDropdown.jsx
│   │   ├── DatePickerModal.jsx
│   │   ├── DetailHeader.jsx
│   │   ├── DisposisiCard.jsx
│   │   ├── DokumenCounter.jsx
│   │   ├── DokumenPreview.jsx
│   │   ├── EditorCard.jsx
│   │   ├── Header.jsx
│   │   ├── InputField.jsx
│   │   ├── ModalConfirmation.jsx
│   │   ├── NotificationPanel.jsx
│   │   ├── Pagination.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SessionVerificationOverlay.jsx
│   │   ├── SideMenu.jsx
│   │   ├── StatusDropdown.jsx
│   │   ├── StickyBottomBar.jsx
│   │   ├── Toast.jsx
│   │   ├── UploadDokumenCard.jsx
│   │   ├── UploadDokumenSlider.jsx
│   │   └── VerificationOverlay.jsx
│   └── otorisasi/
│       ├── jrcare/
│       │   ├── OtorisasiCaseCardJrCare.jsx
│       │   └── OtorisasiConfirmationModalJrCare.jsx
│       ├── pengajuan/
│       │   ├── OtorisasiCaseCardPengajuan.jsx
│       │   ├── OtorisasiCaseCardPengajuanProses.jsx
│       │   ├── OtorisasiCaseInfoCardPengajuan.jsx
│       │   ├── OtorisasiFormProcessPengajuan.jsx
│       │   ├── OtorisasiPersetujuanOverlay.jsx
│       │   ├── OtorisasiSantunanCard.jsx
│       │   └── OtorisasiStatusBadgePengajuan.jsx
│       └── register/
│           ├── OtorisasiCaseCardRegister.jsx
│           ├── OtorisasiCaseInfoCardRegister.jsx
│           ├── OtorisasiFormProcessRegister.jsx
│           ├── OtorisasiRegisterSementaraCard.jsx
│           └── OtorisasiStatusBadgeRegister.jsx
├── contexts/
│   ├── LayoutContext.jsx
│   └── LayoutProvider.jsx
├── layouts/
│   ├── approval/
│   │   ├── DetailApprovalGLLayout.jsx
│   │   ├── DetailApprovalPengajuanLayout.jsx
│   │   └── DetailApprovalRegisterLayout.jsx
│   ├── otorisasi/
│   │   ├── DetailOtorisasiPengajuanLayout.jsx
│   │   └── DetailOtorisasiRegisterLayout.jsx
│   ├── DataDetailPengajuanLayout.jsx
│   ├── DataDokumenLayout.jsx
│   ├── DetailKelengkapanDokumenRegisterLayout.jsx
│   ├── DetailMABLayout.jsx
│   └── MainLayout.jsx
├── pages/
│   ├── approval/
│   │   ├── DetailApprovalGL.jsx
│   │   ├── DetailApprovalPengajuan.jsx
│   │   ├── DetailApprovalRegister.jsx
│   │   └── ListApproval.jsx
│   ├── otorisasi/
│   │   ├── DetailOtorisasiPengajuan.jsx
│   │   ├── DetailOtorisasiRegister.jsx
│   │   └── ListOtorisasi.jsx
│   ├── DataDetailPengajuan.jsx
│   ├── DataDokumen.jsx
│   ├── DetailKelengkapanDokumenRegister.jsx
│   ├── DetailMAB.jsx
│   ├── Home.jsx
│   └── LoginFlow.jsx
├── router/
│   ├── index.jsx
│   └── routePath.js
├── schemas/
│   └── authSchema.js
├── services/
│   ├── api/
│   │   ├── approvalApi.js
│   │   └── authApi.js
│   ├── data/
│   │   └── dummyData.js
│   └── lib/
│       └── axios.js
├── stores/
│   ├── approvalStore.js
│   └── authStore.js
├── utils/
│   ├── env.js
│   ├── toast.js
│   └── useScrollRestoration.js
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```
