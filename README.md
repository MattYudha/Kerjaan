# Otorisasi Mobile

Mobile UI for PT Jasa Raharja's Santunan Online Authorization Application.

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS v4

## Pages Implemented

### 1. LoginFlow
- Welcome screen with Jasa Raharja branding
- Login form with username and password
- OTP verification screen

### 2. ListPersetujuan (Approval List)
- Header with notifications and side menu
- Search bar with filter functionality
- Date range picker
- Case cards with status indicators (Menunggu Otorisasi, Revisi)
- Side menu navigation
- Notification panel

### 3. PanelOtorisasi (Authorization Panel)
- Case detail header with back navigation
- Case info card (Register ID, date, name, payment type, case type)
- Status badge
- Data sections:
  - DATA KEJADIAN (incident data)
  - DATA KORBAN (victim data)
  - DATA PERAWATAN (treatment data)
- Authorization form with dropdowns and date picker
- Document access button

### 4. DataDokumen (Document Viewer)
- Document header with download button
- Document dropdown selector (6 document types)
- PDF viewer with skeleton placeholder
- Zoom controls (zoom in/out, rotate, maximize)
- Document pagination (prev/next navigation)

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
├── components/
│   ├── Button.jsx
│   ├── CaseCard.jsx
│   ├── CaseInfoCard.jsx
│   ├── DatePickerModal.jsx
│   ├── DetailHeader.jsx
│   ├── DocumentViewer.jsx
│   ├── Dropdown.jsx
│   ├── FilterBar.jsx
│   ├── FormOtorisasi.jsx
│   ├── Header.jsx
│   ├── Icons.jsx
│   ├── InfoCard.jsx
│   ├── InputField.jsx
│   ├── NotificationPanel.jsx
│   ├── SearchBar.jsx
│   ├── SideMenu.jsx
│   ├── StatusBadge.jsx
│   └── StatusBar.jsx
├── pages/
│   ├── DataDokumen.jsx
│   ├── ListPersetujuan.jsx
│   ├── LoginFlow.jsx
│   └── PanelOtorisasi.jsx
├── App.jsx
├── main.jsx
└── index.css
```
