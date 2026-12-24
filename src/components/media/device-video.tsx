import type { Locale } from '@/i18n/config';
import { getMessages } from '@/i18n/messages';

import { AutoplayVideo } from './autoplay-video';
import { type AppVideoKey, appVideos } from './data/app-videos';
import { DeviceFrame, type DeviceKind } from './device-frame';

export interface DeviceVideoProps {
  locale: Locale;
  video: AppVideoKey;
  device: DeviceKind;
  /** 영상이 보여 주는 내용(대체 텍스트) */
  label: string;
  className?: string | undefined;
}

/** 앱 화면 녹화를 기기 틀 안에서 반복 재생한다. */
export function DeviceVideo({ locale, video, device, label, className }: DeviceVideoProps) {
  const { webm, mp4, poster, width, height } = appVideos[video];
  return (
    <DeviceFrame device={device} ratio={width / height} className={className}>
      <AutoplayVideo
        webm={webm}
        mp4={mp4}
        poster={poster}
        aria-label={label}
        labels={getMessages(locale).media}
      />
    </DeviceFrame>
  );
}
