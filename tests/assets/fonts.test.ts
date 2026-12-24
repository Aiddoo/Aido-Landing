import { createHash } from 'node:crypto';
import { glob, readdir, readFile } from 'node:fs/promises';

import { describe, expect, it } from 'vitest';
import * as z from 'zod';

import inputs from '@/components/fonts/data/font-subset-inputs.json';
import manifest from '@/components/fonts/data/font-subset-manifest.json';
import { englishDisplayFont, koreanDisplayFont } from '@/components/fonts/font-assets';

const MAX_FONT_BYTES = 300 * 1024;
const FALLBACK_METRICS = [
  'size-adjust',
  'ascent-override',
  'descent-override',
  'line-gap-override',
];

const css = await readFile('src/components/fonts/web-fonts.css', 'utf8');
const families = z
  .record(z.string(), z.object({ missing: z.string(), slices: z.record(z.string(), z.string()) }))
  .parse(manifest.faces);
const slices = Object.entries(families).flatMap(([face, { slices: files }]) =>
  Object.entries(files).map(([file, characters]) => ({ face, file, characters })),
);

const sortCharacters = (text: Iterable<string>) =>
  [...text].toSorted((a, b) => (a.codePointAt(0) ?? 0) - (b.codePointAt(0) ?? 0)).join('');

/** 한 `@font-face`의 설명자를 읽는다. */
function parseFace(block: string) {
  const read = (pattern: RegExp) => block.match(pattern)?.[1] ?? '';
  return {
    block,
    name: `${read(/font-family:\s*"([^"]+)"/)} ${read(/font-weight:\s*(\d+)/)}`,
    file: read(/url\(\/fonts\/([^)]+)\)/),
    ranges: read(/unicode-range:\s*([^;]+);/)
      .split(',')
      .map((range) => {
        const [start = '', end = start] = range.trim().replace('U+', '').split('-');
        return [Number.parseInt(start, 16), Number.parseInt(end, 16)] as const;
      }),
  };
}

const faces = [...css.matchAll(/@font-face\s*\{([^}]+)\}/g)].map(([, block = '']) =>
  parseFace(block),
);
const webFaces = faces.filter(({ file }) => file !== '');

describe('글꼴', () => {
  it('공개 문구에 새 글자가 생기면 조각을 다시 만든다', async () => {
    // Given
    const characters = new Set(Array.from({ length: 95 }, (_, i) => String.fromCodePoint(i + 32)));

    // When
    for await (const file of glob(inputs.patterns))
      for (const character of await readFile(file, 'utf8'))
        if (character >= ' ') characters.add(character);

    // Then
    expect(sortCharacters(characters)).toBe(manifest.text);
  });

  it.each(Object.entries(families))('%s 조각은 공개 문구를 겹치지 않게 나눈다', (_, face) => {
    const covered = Object.values(face.slices).join('') + face.missing;
    const expected = manifest.text;
    // 영어 전용 조각은 영어 페이지가 그리는 글자만 담고 나머지를 missing에 적는다.
    expect(sortCharacters(covered)).toBe(expected);
  });

  it('CSS의 unicode-range가 조각에 담긴 글자와 같다', () => {
    const declared = webFaces.map(({ name, file, ranges }) => ({
      face: name,
      file,
      characters: ranges
        .flatMap(([start, end]) =>
          Array.from({ length: end - start + 1 }, (_, i) => String.fromCodePoint(start + i)),
        )
        .join(''),
    }));
    expect(declared.toSorted((a, b) => a.file.localeCompare(b.file))).toEqual(
      slices.toSorted((a, b) => a.file.localeCompare(b.file)),
    );
  });

  it('public/fonts에는 쓰는 조각만 있고, 이름의 해시와 용량이 맞는다', async () => {
    // When
    const files = (await readdir('public/fonts')).filter((file) => file.endsWith('.woff2'));
    const broken = await Promise.all(
      files.map(async (file) => {
        const bytes = await readFile(`public/fonts/${file}`);
        const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
        const isValid =
          bytes.toString('ascii', 0, 4) === 'wOF2' &&
          bytes.length <= MAX_FONT_BYTES &&
          file.endsWith(`-${hash}.woff2`);
        return isValid ? [] : [file];
      }),
    );

    // Then
    expect(files.toSorted()).toEqual(webFaces.map(({ file }) => file).toSorted());
    expect(broken.flat()).toEqual([]);
  });

  it('늦게 와도 글이 먼저 보이고, 대체 글꼴은 폭과 높이를 맞춘다', () => {
    for (const { block } of webFaces) expect(block).toMatch(/font-display:\s*swap/);
    for (const { block } of faces.filter(({ file }) => file === '')) {
      expect(block).toMatch(/src:\s*local\(/);
      for (const metric of FALLBACK_METRICS) expect(block).toContain(`${metric}:`);
    }
  });

  it('미리 받는 제목 글꼴이 실제 조각이고, 외부 글꼴 서버를 쓰지 않는다', () => {
    const files = webFaces.map(({ file }) => `/fonts/${file}`);
    expect(files).toContain(koreanDisplayFont);
    expect(files).toContain(englishDisplayFont);
    expect(css).not.toMatch(/https?:\/\//);
  });

  it.each(['gaegu', 'wanted-sans'])('%s OFL 라이선스를 함께 배포한다', async (family) => {
    await expect(readFile(`public/fonts/${family}-OFL.txt`, 'utf8')).resolves.toMatch(
      /SIL OPEN FONT LICENSE/,
    );
  });
});
