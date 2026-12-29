import type { AppVideoKey } from '@/components/media/data/app-videos';

/** 앱의 날씨 상태 순서로 보여 준다. 설명은 영상 키로 연결한다. */
export const weatherSceneVideos = [
  { video: 'weather-clear-night', time: 'night' },
  { video: 'weather-mostly-clear', time: 'day' },
  { video: 'weather-partly-cloudy', time: 'day' },
  { video: 'weather-mostly-cloudy', time: 'day' },
  { video: 'weather-cloudy', time: 'day' },
  { video: 'weather-foggy', time: 'day' },
  { video: 'weather-hazy', time: 'day' },
  { video: 'weather-windy', time: 'day' },
  { video: 'weather-drizzle', time: 'day' },
  { video: 'weather-rain-night', time: 'night' },
  { video: 'weather-heavy-rain', time: 'day' },
  { video: 'weather-thunderstorms-night', time: 'night' },
  { video: 'weather-sleet', time: 'day' },
  { video: 'weather-snow', time: 'day' },
  { video: 'weather-heavy-snow', time: 'day' },
  { video: 'weather-hail', time: 'day' },
  { video: 'weather-hot', time: 'day' },
  { video: 'weather-frigid', time: 'day' },
] as const satisfies readonly { video: AppVideoKey; time: 'day' | 'night' }[];

export type WeatherSceneKey = (typeof weatherSceneVideos)[number]['video'];
