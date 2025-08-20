// CSV Export utility
export const exportToCSV = (data, filename = 'vendors.csv') => {
  if (!data || data.length === 0) {
    alert('No data to export');
    return;
  }

  // Define CSV headers
  const headers = ['ID', 'Name', 'Email', 'Phone', 'Status', 'Address', 'Created At'];
  
  // Convert data to CSV format
  const csvContent = [
    headers.join(','),
    ...data.map(vendor => [
      vendor.id,
      `"${vendor.name}"`,
      vendor.email,
      vendor.phone,
      vendor.status,
      `"${vendor.address || ''}"`,
      new Date(vendor.createdAt).toLocaleDateString()
    ].join(','))
  ].join('\n');

  // Create and download the file
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

// Format data for CSV export
export const formatVendorsForExport = (vendors) => {
  return vendors.map(vendor => ({
    ...vendor,
    createdAt: vendor.createdAt || new Date().toISOString()
  }));
};
