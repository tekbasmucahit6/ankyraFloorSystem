// pages/TakeLabelSystemScreen.jsx
import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import { useNavigate } from 'react-router-dom';

export default function TakeLabelSystemScreen() {
  const navigate = useNavigate();

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (event) => {
      const data = new Uint8Array(event.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(worksheet);
      
      // Veriyi geçici olarak sakla ve sonuç sayfasına yönlendir
      localStorage.setItem('labelData', JSON.stringify(json));
      navigate('/process-labels');
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div style={{ padding: '50px', textAlign: 'center' }}>
      <h1>Etiket Verisi Yükle</h1>
      <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} />
    </div>
  );
}