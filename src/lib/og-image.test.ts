import { readFile } from 'node:fs/promises';

import { expect, it, vi } from 'vitest';

import { ogImageSize } from './og-image';

vi.mock('node:fs/promises', () => ({ readFile: vi.fn() }));

it('배포된 초대 화면에는 그림 파일이 없으므로 모듈을 불러올 때 파일을 읽지 않는다', () => {
  expect(ogImageSize).toEqual({ width: 1200, height: 630 });
  expect(readFile).not.toHaveBeenCalled();
});
