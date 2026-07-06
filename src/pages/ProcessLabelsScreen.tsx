import React from 'react';
import JsBarcode from 'jsbarcode';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import html2canvas from 'html2canvas';

export default function ProcessLabelsScreen() {
  const data = JSON.parse(localStorage.getItem('labelData') || '[]');

  const generateLabels = async () => {
    const zip = new JSZip();
    const labelDiv = document.getElementById('label-template-render');

    for (let i = 0; i < data.length; i++) {
      const item = data[i];
      
      // 1. Önce verileri yerleştir
      labelDiv.querySelector('#label-barkod-text').innerText = item.barkod;
      labelDiv.querySelector('#label-olcu').innerText = item.olcu;
      
      // 2. Barkodu oluştur (displayValue: false)
      JsBarcode('#barcode-canvas', item.barkod, { 
        format: "CODE128",
        width: 2,
        height: 40,
        displayValue: false 
      });

      // 3. Tasarımı görselleştir
      const canvas = await html2canvas(labelDiv, { scale: 2 });
      const imgData = canvas.toDataURL("image/png").split(',')[1];
      
      // 4. Zip'e ekle
      zip.file(`etiket_${item.barkod}.png`, imgData, { base64: true });
    }

    const content = await zip.generateAsync({ type: "blob" });
    saveAs(content, "halı_etiketleri.zip");
  };

  return (
    <div style={{ padding: '40px' }}>
      <h1>Etiket Üretim Paneli</h1>
      <button onClick={generateLabels} style={{ padding: '15px', cursor: 'pointer' }}>
        Tüm Etiketleri İndir
      </button>

      {/* GİZLİ TASARIM ALANI - HİYERARŞİ: BARKOD -> NO -> ÖLÇÜ */}
      <div id="label-template-render" style={{
        width: '300px', height: '220px', border: '1px solid #000', 
        padding: '20px', background: 'white', position: 'absolute', left: '-9999px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '8px'
      }}>
        {/* 1. Logo */}
        <img src="/logo.png" alt="Logo" style={{ width: '80px', marginBottom: '5px' }} />
        
        {/* 2. Barkod Çizgileri */}
        <svg id="barcode-canvas"></svg>
        
        {/* 3. Barkod Numarası */}
        <p id="label-barkod-text" style={{ fontSize: '16px', margin: 0, fontWeight: 'bold' }}></p>
        
        {/* 4. Ölçü */}
        <p id="label-olcu" style={{ fontSize: '18px', margin: 0 }}></p>
      </div>
    </div>
  );
}