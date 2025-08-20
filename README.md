# 🏢 React Vendor Management Dashboard

A complete vendor management system built with React, featuring CRUD operations, search & filter functionality, pagination, and CSV export capabilities.

## ✨ Features

### Core Functionality
- ✅ **Add new vendors** - Complete form with validation
- ✅ **View vendor list** - Responsive table with all vendor information
- ✅ **Edit vendor details** - Update existing vendor information
- ✅ **Delete vendors** - Remove vendors with confirmation modal
- ✅ **Search & filter** - Search by name/email and filter by status
- ✅ **Vendor details page** - Detailed view of individual vendors

### Advanced Features
- 🔍 **Real-time search** - Instant search results as you type
- 📊 **Status filtering** - Filter by Active/Inactive status
- 📄 **Pagination** - Navigate through large vendor lists
- 📥 **CSV Export** - Export filtered vendor data
- ✅ **Form validation** - Client-side validation with error messages
- 🔄 **State management** - Context API for global state
- 💾 **Local storage** - Data persistence across sessions
- 📱 **Responsive design** - Works on all device sizes

## 🛠 Tech Stack

- **React 19** - Latest React with functional components and hooks
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Context API** - State management
- **Vite** - Fast build tool and dev server

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```

## 🎯 Usage Guide

### Adding a New Vendor
1. Click the "Add Vendor" button on the main page
2. Fill in the required information:
   - Vendor Name (required)
   - Email Address (required, must be valid)
   - Phone Number (required)
   - Status (Active/Inactive)
   - Address (optional)
3. Click "Add Vendor" to save

### Editing a Vendor
1. Click the "Edit" button next to any vendor in the table
2. Update the information in the form
3. Click "Update Vendor" to save changes

### Searching and Filtering
- Use the search bar to find vendors by name or email
- Use the status dropdown to filter by Active/Inactive vendors
- Click "Clear" to reset all filters

### Exporting Data
- Click the "Export CSV" button to download vendor data
- The export includes all currently filtered vendors

## 🎨 UI/UX Features

- **Clean, modern design** with TailwindCSS
- **Responsive layout** that works on mobile, tablet, and desktop
- **Interactive elements** with hover states and focus indicators
- **Loading states** for better user experience
- **Error handling** with user-friendly messages
- **Confirmation modals** for destructive actions
- **Breadcrumb navigation** for easy navigation
- **Status badges** with color coding
- **Statistics cards** showing vendor counts

## 📊 Data Storage

The application starts with an empty vendor list. All vendor data is stored in browser's localStorage, so your data will persist between sessions on the same device.

---

**Built with ❤️ using React and TailwindCSS**
"# vendor_management" 
