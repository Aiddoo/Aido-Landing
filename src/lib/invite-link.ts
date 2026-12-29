/** 친구 초대 링크 `/i/{코드}`. 첫 캡처 그룹이 코드 자리이며 유효성은 따로 검사한다. */
export const INVITE_LINK_PATTERN = /^\/i\/([^/]+)\/?$/;

export const INVITE_CODE_PATH_PATTERN = /^\/(?:(?:ko|en)\/)?invite\/[^/]+\/?$/;
