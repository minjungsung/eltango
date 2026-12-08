/**
 * 개인정보처리방침 본문 — `/privacy` 한 페이지에서만 쓴다.
 *
 * 개인정보 수집·이용 동의 문구(수집 항목·보유 기간·거부 시 안내)는
 * `messages/{ko,en}.json` 의 `registerForm.consent*` 키와 홈 신청 밴드의
 * 안내 블록(`components/warmwhite-home.tsx`)이 같은 내용을 쓴다.
 * 문구를 고칠 때는 세 곳을 같이 본다.
 */

export type PrivacyBlock =
  | { kind: "p"; text: string }
  | { kind: "rows"; rows: { label: string; value: string }[] }
  | { kind: "bullets"; items: string[] };

export type PrivacySection = { heading: string; blocks: PrivacyBlock[] };

export type PrivacyDoc = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: PrivacySection[];
  officerTitle: string;
  officerRows: { label: string; value: string }[];
  reliefTitle: string;
  reliefText: string;
  backHome: string;
};

const KO: PrivacyDoc = {
  eyebrow: "Privacy",
  title: "개인정보처리방침",
  updated: "시행일 2026년 12월 8일",
  intro:
    '서울탱고아카데미 엘땅고(이하 "학원")는 「개인정보 보호법」에 따라 수강생과 상담 신청자의 개인정보를 아래와 같이 처리합니다.',
  sections: [
    {
      heading: "1. 개인정보의 수집·이용 목적과 항목",
      blocks: [
        { kind: "p", text: "학원은 아래 경로로만 개인정보를 받습니다." },
        {
          kind: "rows",
          rows: [
            {
              label: "홈페이지 상담 신청",
              value: "성명(닉네임), 연락처, 남기실 말씀(선택) — 상담 응대와 수업 안내",
            },
            {
              label: "첫 수업 안내서 신청",
              value: "성명, 연락처, 관심 수업, 희망 요일 — 안내서 발송과 개강·수강료 안내",
            },
            {
              label: "수강 신청",
              value:
                "성명(닉네임), 연락처, 성별, 연령대 — 수강신청 접수, 수업 성비 배정, 안내 연락",
            },
          ],
        },
        {
          kind: "p",
          text: "홈페이지를 여는 과정에서 접속 IP, 브라우저·기기 정보, 방문 일시, 유입 경로, 쿠키가 자동으로 수집될 수 있습니다. 접속 통계와 광고 전환 측정에만 쓰고, 그 밖의 목적으로 이용하지 않습니다.",
        },
        {
          kind: "p",
          text: "만 14세 미만 아동의 개인정보는 수집하지 않습니다. 성인 수강생을 대상으로 하는 학원입니다.",
        },
      ],
    },
    {
      heading: "2. 보유·이용 기간",
      blocks: [
        {
          kind: "p",
          text: "수강 종료 및 안내 완료 후 1년 동안 보관하고, 기간이 끝나거나 목적을 달성하면 지체 없이 파기합니다. 언제든지 삭제를 요청하시면 즉시 삭제합니다.",
        },
        {
          kind: "bullets",
          items: [
            "상담 신청·안내서 신청 기록 — 접수일로부터 1년",
            "관계 법령에서 보존을 요구하는 기록 — 해당 법령이 정한 기간(예: 계약 또는 청약철회에 관한 기록 5년, 대금결제 및 재화 등의 공급에 관한 기록 5년, 소비자 불만 또는 분쟁처리에 관한 기록 3년, 표시·광고에 관한 기록 6개월)",
          ],
        },
      ],
    },
    {
      heading: "3. 개인정보의 제3자 제공",
      blocks: [
        {
          kind: "p",
          text: "개인정보를 제3자에게 제공하지 않습니다. 법령에 따라 요구되는 경우에만 법이 정한 범위 안에서 제공합니다.",
        },
      ],
    },
    {
      heading: "4. 개인정보 처리의 위탁과 국외 이전",
      blocks: [
        {
          kind: "p",
          text: "신청 접수와 안내 연락을 위해 아래 업체의 서비스를 이용하며, 이 과정에서 개인정보가 정보통신망을 통해 전송됩니다. 보유 기간은 위 2항과 같습니다.",
        },
        {
          kind: "rows",
          rows: [
            {
              label: "Google LLC",
              value: "구글 폼·시트, 메일 — 신청 접수와 명단 관리 / 이전 국가: 미국",
            },
            { label: "Vercel Inc.", value: "홈페이지 호스팅과 접속 기록 보관 / 이전 국가: 미국" },
            {
              label: "Meta Platforms, Inc.",
              value: "광고 전환 측정(메타 픽셀) / 이전 국가: 미국",
            },
            { label: "카카오(주)", value: "카카오톡 오픈채팅 상담 연결 / 국내" },
            { label: "네이버(주)", value: "네이버 예약·플레이스 / 국내" },
          ],
        },
      ],
    },
    {
      heading: "5. 정보주체의 권리와 행사 방법",
      blocks: [
        {
          kind: "p",
          text: "언제든지 아래 권리를 행사하실 수 있습니다. 전화나 메일로 요청하시면 지체 없이 조치합니다.",
        },
        {
          kind: "bullets",
          items: [
            "개인정보 열람 요구",
            "잘못된 개인정보의 정정·삭제 요구",
            "개인정보 처리의 정지 요구",
            "수집·이용 동의의 철회",
          ],
        },
        {
          kind: "p",
          text: "대리인을 통해 요청하실 수도 있습니다. 본인 확인이 끝나면 요청한 날부터 지체 없이 처리합니다.",
        },
      ],
    },
    {
      heading: "6. 개인정보의 파기 절차와 방법",
      blocks: [
        {
          kind: "p",
          text: "보유 기간이 끝나거나 목적을 달성한 개인정보는 지체 없이 파기합니다. 전자적 파일은 복구할 수 없는 방법으로 삭제하고, 종이 문서는 분쇄합니다.",
        },
      ],
    },
    {
      heading: "7. 쿠키와 접속 기록",
      blocks: [
        {
          kind: "p",
          text: "화면 테마 기억, 방문 통계, 광고 전환 측정에 쿠키를 사용합니다. 브라우저 설정에서 쿠키 저장을 거부하실 수 있고, 이 경우 일부 기능이 제한될 수 있습니다.",
        },
      ],
    },
    {
      heading: "8. 동의를 거부할 권리",
      blocks: [
        {
          kind: "p",
          text: "개인정보 수집·이용 동의를 거부하실 수 있습니다. 다만 동의하지 않으시면 수강신청 접수와 안내 연락이 제한될 수 있습니다.",
        },
      ],
    },
    {
      heading: "9. 방침의 변경과 고지",
      blocks: [
        {
          kind: "p",
          text: "이 방침이 바뀌면 시행 전에 홈페이지에 알립니다. 바뀐 내용은 시행일부터 적용됩니다.",
        },
      ],
    },
  ],
  officerTitle: "개인정보 보호책임자",
  officerRows: [
    { label: "성명", value: "이인경 (대표 원장)" },
    { label: "전화", value: "0507-1404-9899" },
    { label: "메일", value: "fishlove0@daum.net" },
    { label: "주소", value: "서울 서초구 주흥길 12, 2층" },
  ],
  reliefTitle: "권익침해 구제 방법",
  reliefText:
    "개인정보 침해에 대한 신고·상담은 개인정보침해신고센터(privacy.kisa.or.kr, 국번 없이 118)에, 수사·기소 관련 문의는 대검찰청(www.spo.go.kr, 1301)과 경찰청 사이버수사국(ecrm.police.go.kr, 182)에 하실 수 있습니다.",
  backHome: "홈으로",
};

const EN: PrivacyDoc = {
  eyebrow: "Privacy",
  title: "Privacy Policy",
  updated: "Effective December 8, 2026",
  intro:
    'Seoul Tango Academy El Tango (the "academy") processes the personal information of students and consultation applicants as described below, in line with the Personal Information Protection Act of Korea.',
  sections: [
    {
      heading: "1. What we collect and why",
      blocks: [
        { kind: "p", text: "We receive personal information only through the channels below." },
        {
          kind: "rows",
          rows: [
            {
              label: "Website consultation form",
              value: "Name (nickname), phone number, message (optional) — to reply and guide you to a class",
            },
            {
              label: "First-class guide request",
              value:
                "Name, phone number, class of interest, preferred day — to send the guide and class schedule and fee information",
            },
            {
              label: "Class registration",
              value:
                "Name (nickname), phone number, gender, age group — to register your class, balance the gender ratio in class, and contact you",
            },
          ],
        },
        {
          kind: "p",
          text: "When you open this website, your IP address, browser and device information, visit time, referral path, and cookies may be collected automatically. They are used only for visit statistics and advertising conversion measurement.",
        },
        {
          kind: "p",
          text: "We do not collect personal information from children under 14. The academy teaches adult students.",
        },
      ],
    },
    {
      heading: "2. How long we keep it",
      blocks: [
        {
          kind: "p",
          text: "We keep your information for one year after your class ends and guidance is complete, then delete it without delay once that period ends or the purpose is met. If you ask us to delete it at any time, we delete it immediately.",
        },
        {
          kind: "bullets",
          items: [
            "Consultation and guide request records — one year from the date of receipt",
            "Records that Korean law requires us to keep — for the period set by that law (for example, 5 years for contract and withdrawal records, 5 years for payment and supply records, 3 years for consumer complaint and dispute records, and 6 months for advertising records)",
          ],
        },
      ],
    },
    {
      heading: "3. Sharing with third parties",
      blocks: [
        {
          kind: "p",
          text: "We do not provide your personal information to third parties. We provide it only where the law requires, and only within the scope the law allows.",
        },
      ],
    },
    {
      heading: "4. Processors and overseas transfer",
      blocks: [
        {
          kind: "p",
          text: "We use the services below to receive applications and contact you, and your information is transferred over the network for that purpose. The retention period is the same as in section 2.",
        },
        {
          kind: "rows",
          rows: [
            {
              label: "Google LLC",
              value: "Google Forms, Sheets, and Mail — applications and contact lists / country: United States",
            },
            { label: "Vercel Inc.", value: "Website hosting and access logs / country: United States" },
            {
              label: "Meta Platforms, Inc.",
              value: "Advertising conversion measurement (Meta Pixel) / country: United States",
            },
            { label: "Kakao Corp.", value: "KakaoTalk open chat consultation / Korea" },
            { label: "Naver Corp.", value: "Naver Booking and Place / Korea" },
          ],
        },
      ],
    },
    {
      heading: "5. Your rights",
      blocks: [
        {
          kind: "p",
          text: "You may exercise the rights below at any time. Call or email us and we will act without delay.",
        },
        {
          kind: "bullets",
          items: [
            "Request access to your personal information",
            "Request correction or deletion of incorrect information",
            "Request that we stop processing your information",
            "Withdraw your consent",
          ],
        },
        {
          kind: "p",
          text: "You may also make a request through a representative. Once we confirm your identity, we handle it without delay.",
        },
      ],
    },
    {
      heading: "6. How we destroy it",
      blocks: [
        {
          kind: "p",
          text: "When the retention period ends or the purpose is met, we destroy the information without delay. Electronic files are deleted in a way that cannot be recovered, and paper documents are shredded.",
        },
      ],
    },
    {
      heading: "7. Cookies and access logs",
      blocks: [
        {
          kind: "p",
          text: "We use cookies to remember your display theme, measure visits, and measure advertising conversions. You can refuse cookies in your browser settings; some features may then be limited.",
        },
      ],
    },
    {
      heading: "8. Your right to refuse",
      blocks: [
        {
          kind: "p",
          text: "You may refuse consent to the collection and use of your personal information. If you do, class registration and contact may be limited.",
        },
      ],
    },
    {
      heading: "9. Changes to this policy",
      blocks: [
        {
          kind: "p",
          text: "If this policy changes, we announce it on this website before it takes effect. The changed policy applies from its effective date.",
        },
      ],
    },
  ],
  officerTitle: "Privacy officer",
  officerRows: [
    { label: "Name", value: "In-kyung Lee (Director)" },
    { label: "Phone", value: "0507-1404-9899" },
    { label: "Email", value: "fishlove0@daum.net" },
    { label: "Address", value: "2F, 12 Juheung-gil, Seocho-gu, Seoul" },
  ],
  reliefTitle: "Where to report a violation",
  reliefText:
    "To report or ask about a privacy violation, contact the Korea Internet & Security Agency Privacy Infringement Report Center (privacy.kisa.or.kr, 118). For investigation matters, contact the Supreme Prosecutors' Office (www.spo.go.kr, 1301) or the National Police Agency Cyber Bureau (ecrm.police.go.kr, 182).",
  backHome: "Back to home",
};

export const privacyDocs: Record<string, PrivacyDoc> = { ko: KO, en: EN };

export function getPrivacyDoc(locale: string): PrivacyDoc {
  return privacyDocs[locale] ?? KO;
}
