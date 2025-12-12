/**
 * 숫자를 한글 단위로 포맷팅합니다.
 * 1만 이상: "1만", "10만", "1억", "1조" 등
 * 1만 미만: "1,234" (콤마 구분)
 */
export function formatCurrency(value: number): string {
  if (value >= 1000000000000) {
    // 1조 이상
    const jo = value / 1000000000000;
    if (jo >= 10) {
      return `${Math.floor(jo)}조`;
    }
    return `${jo.toFixed(1)}조`;
  }

  if (value >= 100000000) {
    // 1억 이상
    const uk = value / 100000000;
    if (uk >= 10) {
      return `${Math.floor(uk)}억`;
    }
    return `${uk.toFixed(1)}억`;
  }

  if (value >= 10000) {
    // 1만 이상
    const man = value / 10000;
    if (man >= 10) {
      return `${Math.floor(man)}만`;
    }
    return `${man.toFixed(1)}만`;
  }

  // 1만 미만은 콤마로 구분
  return value.toLocaleString();
}
