type LegalSection = {
  /** 페이지 안 주소. `{#overseas-transfer}`처럼 원문에 적은 주소는 앱이 직접 연다. */
  id: string;
  title: string;
  body: string;
};

export type LegalContent = {
  /** 시행일과 이번 개정에서 달라진 점 */
  preface: string;
  sections: LegalSection[];
};

/** `# 제목`은 페이지 제목과 겹쳐 버리고, `## 조항`마다 한 덩어리로 나눈다. */
export function parseLegalDocument(markdown: string): LegalContent {
  const [head = '', ...articles] = markdown.split(/^## /mu);
  return {
    preface: removeRules(head.replace(/^# .*$/mu, '')),
    sections: articles.map((article, index) => {
      const [, heading = '', body = ''] = article.match(/^(.*)\n?([\s\S]*)$/u) ?? [];
      const [, title = heading, anchor] = heading.match(/^(.*?)\s*\{#([a-z0-9-]+)\}\s*$/u) ?? [];
      return { id: anchor ?? `section-${index + 1}`, title: title.trim(), body: removeRules(body) };
    }),
  };
}

function removeRules(markdown: string) {
  return markdown.replaceAll(/^---$/gmu, '').trim();
}

export const LegalDocumentPolicy = { parse: parseLegalDocument } as const;
