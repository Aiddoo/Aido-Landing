import type { Thing, WithContext } from 'schema-dts';

export function StructuredData({ data }: { data: WithContext<Thing> }) {
  return (
    <script
      type="application/ld+json"
      // 정적 문구만 담고, 스크립트를 닫을 수 있는 `<`는 이스케이프한다.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replaceAll('<', String.raw`\u003c`),
      }}
    />
  );
}
