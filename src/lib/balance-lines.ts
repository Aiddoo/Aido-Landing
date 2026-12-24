/** 글자 크기를 1로 봤을 때 한 글자의 평균 폭 */
export type CharacterWidths = { hangul: number; other: number };

const STEP = 0.5;

export function measureText(text: string, { hangul, other }: CharacterWidths) {
  return [...text].reduce((sum, char) => sum + (/[가-힣]/.test(char) ? hangul : other), 0);
}

/**
 * ImageResponse(satori)의 줄바꿈은 `to-do`나 쉼표 앞에서도 끊는다.
 * 띄어쓰기에서만 나누고, 줄 수를 늘리지 않는 가장 좁은 폭을 찾아 줄 길이를 고르게 맞춘다.
 */
export function balanceLines(text: string, maxWidth: number, widths: CharacterWidths) {
  const words = text.split(' ');
  let lines = wrapWords(words, maxWidth, widths);
  const lineCount = lines.length;
  for (let limit = maxWidth - STEP; limit > 0; limit -= STEP) {
    const narrower = wrapWords(words, limit, widths);
    if (narrower.length > lineCount) break;
    lines = narrower;
  }
  return lines;
}

function wrapWords(words: string[], limit: number, widths: CharacterWidths) {
  const [first = '', ...rest] = words;
  return rest.reduce(
    (lines, word) => {
      const joined = `${lines.at(-1)} ${word}`;
      return measureText(joined, widths) <= limit ? lines.with(-1, joined) : [...lines, word];
    },
    [first],
  );
}
