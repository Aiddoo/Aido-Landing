/**
 * 배포한 뒤 바뀐 페이지를 네이버(Yeti)에 알린다. 사이트맵의 lastmod가 기준일 이후인 주소만 보낸다.
 * 사용: pnpm indexnow:submit -- 2026-12-23
 */
const SITE_URL = "https://aido.kr";
// 소유확인용 공개 값이다. 같은 이름의 파일이 public/에 있어야 한다.
const KEY = "73809a674fb141cb84fa16766c68c116";
const ENDPOINT = "https://searchadvisor.naver.com/indexnow";

const since = process.argv.slice(2).find((value) => value !== "--");
if (!since || Number.isNaN(Date.parse(since)))
  throw new Error("기준일을 YYYY-MM-DD로 넣어 주세요.");

const keyFile = await fetch(`${SITE_URL}/${KEY}.txt`);
if (!keyFile.ok || (await keyFile.text()).trim() !== KEY)
  throw new Error("키 파일이 아직 배포되지 않았어요.");

const sitemap = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<url>(.*?)<\/url>/gs)].flatMap(
  ([, entry]) => {
    const url = entry.match(/<loc>(.*?)<\/loc>/)?.[1];
    const updatedAt = entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
    return url && updatedAt && since <= updatedAt ? [url] : [];
  },
);
if (urlList.length === 0)
  throw new Error(`${since} 이후 바뀐 페이지가 없어요.`);

const response = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY}.txt`,
    urlList,
  }),
});
console.log(`IndexNow ${response.status}: ${urlList.length} URLs`);
console.log(urlList.join("\n"));
// 200은 접수, 202는 키 확인 대기다. 색인이나 순위를 보장하지 않는다.
if (!response.ok) throw new Error(await response.text());
