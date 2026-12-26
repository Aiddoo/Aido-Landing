'use client';

import { preload } from 'react-dom';

import crayon from './assets/crayon.svg';

/** 첫 화면에서 가장 큰 배경이므로 스타일시트 해석을 기다리지 않고 요청한다. */
export function CrayonPreload() {
  preload(crayon.src, { as: 'image', type: 'image/svg+xml', fetchPriority: 'high' });

  return null;
}
