// Modul bawaan Node.js untuk membuat folder / cek file di sistem operasi
import fs from 'fs';
// Modul bawaan Node.js untuk merakit path folder & nama file lintas OS (Windows/Mac/Linux)
import path from 'path';

// Membersihkan teks agar aman dipakai sebagai nama folder atau nama file
function sanitizeSegment(value) {
  return (
    String(value || '')
      .trim() // hapus spasi berlebih di awal/akhir
      .replace(/[<>:"/\\|?*]/g, '') // buang karakter yang dilarang di path Windows/OS
      .replace(/\s+/g, ' ') // satukan spasi ganda jadi satu spasi
      .trim() || 'untitled' // fallback kalau hasilnya kosong
  );
}

// Membuat format timestamp: YYYYMMDD_HHmmssSSS (termasuk milidetik agar tidak bentrok)
function formatTimestamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0'); // pastikan angka 1 digit jadi 2 digit (misal 5 -> "05")

  const year = date.getFullYear(); // tahun 4 digit, misal 2026
  const month = pad(date.getMonth() + 1); // bulan 01-12 (getMonth() mulai dari 0)
  const day = pad(date.getDate()); // tanggal 01-31
  const hour = pad(date.getHours()); // jam 00-23
  const minute = pad(date.getMinutes()); // menit 00-59
  const second = pad(date.getSeconds()); // detik 00-59
  const ms = String(date.getMilliseconds()).padStart(3, '0'); // milidetik 000-999

  return `${year}${month}${day}_${hour}${minute}${second}${ms}`;
}

/**
 * Mengambil screenshot (dari `page` atau `locator`) dan menyimpannya ke:
 * <rootFolder>/<nama-spec>/<hirarki-test>/<baseName>_<timestamp>.png
 *
 * @param {object} target - Object yang punya method `.screenshot()`, misalnya `page` atau `locator`
 * @param {object} testInfo - Object bawaan Playwright dari callback `test(..., async ({ page }, testInfo) => {})`
 * @param {string} baseName - Nama dasar file screenshot, misal 'loginErrorToast'
 * @param {object} [options] - Opsi tambahan: { fullPage?: boolean, rootFolder?: string }
 */
export async function captureScreenshot(target, testInfo, baseName, options = {}) {
  // 1. Tentukan folder utama penampung screenshot (default: 'screenshoot')
  const rootFolder = options.rootFolder ?? 'screenshoot';

  // 2. Ambil nama file *.spec.* tanpa ekstensinya sebagai nama subfolder pertama
  const rawSpecName = testInfo?.file
    ? path.basename(testInfo.file, path.extname(testInfo.file))
    : 'unknown-spec';
  const specFolder = sanitizeSegment(rawSpecName);

  // 3. Ambil hirarki judul test (termasuk describe jika ada) dari `testInfo.titlePath`
  // `titlePath` biasanya berisi [namaFile, ...namaDescribe, judulTest], jadi kita ambil mulai indeks 1
  const rawHierarchy =
    Array.isArray(testInfo?.titlePath) && testInfo.titlePath.length > 1
      ? testInfo.titlePath.slice(1)
      : [testInfo?.title || 'untitled-test'];
  const testFolder = path.join(...rawHierarchy.map(sanitizeSegment));

  // 4. Gabungkan path lengkap lalu buat foldernya jika belum ada (`recursive: true` aman walau sudah ada)
  const outputDir = path.resolve(process.cwd(), rootFolder, specFolder, testFolder);
  fs.mkdirSync(outputDir, { recursive: true });

  // 5. Susun nama file unik: <namaFile>_<timestamp>.png
  const cleanBaseName = sanitizeSegment(baseName).replace(/\s+/g, '-');
  const fileName = `${cleanBaseName}_${formatTimestamp()}.png`;
  const filePath = path.join(outputDir, fileName);

  // 6. Eksekusi screenshot pada `target` (`page` atau `locator`)
  await target.screenshot({
    path: filePath,
    fullPage: options.fullPage ?? false,
  });

  // 7. Kembalikan path file yang tersimpan (berguna kalau mau di-log atau di-attach ke report)
  return filePath;
}