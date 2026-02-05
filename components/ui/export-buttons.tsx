'use client';

import { Button } from '@/components/ui/button';
import { Download, FileJson, FileSpreadsheet } from 'lucide-react';
import { useState } from 'react';

interface ExportButtonsProps {
  data: any[];
  filename: string;
  columns?: { key: string; label: string }[];
}

export function ExportButtons({ data, filename, columns }: ExportButtonsProps) {
  const [exporting, setExporting] = useState<'csv' | 'json' | null>(null);

  const exportToJSON = () => {
    setExporting('json');
    try {
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      downloadBlob(blob, `${filename}.json`);
    } finally {
      setExporting(null);
    }
  };

  const exportToCSV = () => {
    setExporting('csv');
    try {
      if (!data.length) return;
      
      // Use provided columns or extract from first item
      const headers = columns 
        ? columns.map(c => c.key)
        : Object.keys(flattenObject(data[0]));
      
      const headerLabels = columns
        ? columns.map(c => c.label)
        : headers;
      
      const csvRows = [
        headerLabels.join(','),
        ...data.map(item => {
          const flat = flattenObject(item);
          return headers.map(header => {
            const value = flat[header];
            // Escape quotes and wrap in quotes if contains comma
            if (value === null || value === undefined) return '';
            const str = String(value);
            if (str.includes(',') || str.includes('"') || str.includes('\n')) {
              return `"${str.replace(/"/g, '""')}"`;
            }
            return str;
          }).join(',');
        })
      ];
      
      const csvString = csvRows.join('\n');
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      downloadBlob(blob, `${filename}.csv`);
    } finally {
      setExporting(null);
    }
  };

  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Flatten nested objects for CSV
  const flattenObject = (obj: any, prefix = ''): Record<string, any> => {
    const result: Record<string, any> = {};
    for (const key in obj) {
      const value = obj[key];
      const newKey = prefix ? `${prefix}_${key}` : key;
      
      if (value && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Date)) {
        Object.assign(result, flattenObject(value, newKey));
      } else if (Array.isArray(value)) {
        result[newKey] = JSON.stringify(value);
      } else {
        result[newKey] = value;
      }
    }
    return result;
  };

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={exportToCSV}
        disabled={exporting !== null || !data.length}
        className="gap-2"
      >
        <FileSpreadsheet className="h-4 w-4" />
        {exporting === 'csv' ? 'A exportar...' : 'CSV'}
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={exportToJSON}
        disabled={exporting !== null || !data.length}
        className="gap-2"
      >
        <FileJson className="h-4 w-4" />
        {exporting === 'json' ? 'A exportar...' : 'JSON'}
      </Button>
    </div>
  );
}
