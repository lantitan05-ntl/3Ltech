export function formatVND(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(amount) + '₫';
}

export function formatDate(isoString: string): string {
  try {
    const d = new Date(isoString);
    return new Intl.DateTimeFormat('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    }).format(d);
  } catch {
    return isoString;
  }
}

export function numberToVietnameseWords(amount: number): string {
  if (amount === 0) return 'Không đồng';
  const units = ['', 'nghìn', 'triệu', 'tỷ', 'nghìn tỷ', 'triệu tỷ'];
  const digits = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

  function readTriple(num: number, full: boolean): string {
    const h = Math.floor(num / 100);
    const t = Math.floor((num % 100) / 10);
    const u = num % 10;
    if (h === 0 && t === 0 && u === 0) return '';
    let res = '';
    if (full || h > 0) {
      res += digits[h] + ' trăm ';
      if (t === 0 && u > 0) res += 'lẻ ';
    }
    if (t === 1) {
      res += 'mười ';
    } else if (t > 1) {
      res += digits[t] + ' mươi ';
    }
    if (t > 0 && u === 1 && t !== 1) {
      res += 'mốt ';
    } else if (t > 0 && u === 5) {
      res += 'lăm ';
    } else if (u > 0) {
      res += digits[u] + ' ';
    }
    return res.trim();
  }

  let num = Math.floor(Math.abs(amount));
  let str = '';
  let unitIndex = 0;
  while (num > 0) {
    const triple = num % 1000;
    if (triple > 0) {
      const tripleStr = readTriple(triple, num >= 1000);
      str = tripleStr + ' ' + units[unitIndex] + ' ' + str;
    }
    num = Math.floor(num / 1000);
    unitIndex++;
  }
  str = str.trim();
  if (!str) return 'Không đồng';
  return str.charAt(0).toUpperCase() + str.slice(1) + ' đồng chẵn.';
}

