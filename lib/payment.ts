/**
 * 입금 계좌 — 사이트 안에서 계좌를 보여 주는 곳은 전부 이 값을 쓴다.
 *
 * /xmas 신청 완료 화면과 /beginner 입금 안내가 같은 계좌를 쓰도록 한 곳에 모았다.
 * 초급반 신청서(구글 폼) 본문에도 같은 계좌가 안내돼 있다.
 * 계좌가 바뀌면 이 파일만 고치면 된다.
 */
export const PAY_ACCOUNT = {
  bank: "국민은행",
  number: "460240298930",
  holder: "이인경",
} as const;

/** 문자·카톡으로 그대로 보낼 수 있는 한 줄. */
export const PAY_ACCOUNT_LINE = `${PAY_ACCOUNT.bank} ${PAY_ACCOUNT.number} ${PAY_ACCOUNT.holder}`;

export const won = (n: number) => `${n.toLocaleString("ko-KR")}원`;
