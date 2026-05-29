# Setup Google Sheets Order Form

Panduan ini untuk menyimpan data form order dari `index.html` ke Google Sheets saat website di-hosting di GitHub + Vercel.

## 1. Buat Google Sheet

1. Buka Google Sheets.
2. Buat spreadsheet baru, contoh nama: `SHIHAD Project Orders`.
3. Buka menu `Extensions` > `Apps Script`.

## 2. Pasang Apps Script

1. Hapus isi editor Apps Script.
2. Paste isi file `google-apps-script-order.gs`.
3. Simpan project.

## 3. Deploy Endpoint

1. Klik `Deploy` > `New deployment`.
2. Pilih type: `Web app`.
3. Isi:
   - `Execute as`: `Me`
   - `Who has access`: `Anyone`
4. Klik `Deploy`.
5. Copy URL Web App yang berakhiran `/exec`.

## 4. Sambungkan ke Website

Buka `index.html`, cari:

```js
const orderSheetsEndpoint = '';
```

Isi dengan URL Web App:

```js
const orderSheetsEndpoint = 'https://script.google.com/macros/s/AKfycbxxxx/exec';
```

## 5. Test

1. Buka website.
2. Isi form `Isi Data`.
3. Klik `Kirim Data Order`.
4. Data harus masuk ke sheet `Orders`.
5. WhatsApp tetap terbuka untuk konfirmasi admin.

## Catatan Foto

Form statis tidak mengupload file foto langsung ke Google Sheets. Data yang disimpan adalah nama/jumlah file dan link Google Drive jika diisi. Untuk foto asli, minta pembeli mengirim via WhatsApp atau Google Drive.
