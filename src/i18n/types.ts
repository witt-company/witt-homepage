type Item = { title: string; body: string };

type ResearchDomain = {
  category: string; // 영문 카테고리 태그 (예: "Green Energy & Infrastructure")
  title: string; // 센터명
  summary: string; // 센터 한 줄 설명
  points: string[]; // 세부 R&D 항목
};

export type Dictionary = {
  meta: { title: string; description: string };
  nav: {
    about: string;
    services: string;
    technology: string;
    clients: string;
    contact: string;
    research: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    pauseLabel: string;
    playLabel: string;
  };
  about: { heading: string; items: Item[] };
  services: {
    heading: string;
    subtitle: string;
    items: Item[];
  };
  technology: { heading: string; features: Item[] };
  clients: { heading: string; subtitle: string };
  contact: {
    heading: string;
    subtitle: string;
    labels: { info: string; links: string };
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
    };
    info: { phone: string; email: string; address: string };
    quickLinks: { label: string; href: string }[];
  };
  research: {
    meta: { title: string; description: string };
    hero: {
      breadcrumb: string; // 상위 분류 라벨 (예: "연구개발 R&D")
      title: string; // 로컬DX융합연구소
      tagline: string; // 비전 인용문
    };
    tabs: { id: string; label: string }[]; // 페이지 내 탭 (id = 섹션 앵커)
    vision: { heading: string; body: string };
    org: {
      heading: string;
      subtitle: string;
      ceo: string; // 대표이사
      director: string; // 연구소장
      branches: string[]; // 3개 센터
    };
    domains: {
      heading: string;
      subtitle: string;
      items: ResearchDomain[]; // 3개 센터 카드
    };
    model: {
      badge: string; // WITT RESEARCH MODEL
      title: string; // 연구 → 서비스 → 지역 확산
      desc: string;
      steps: Item[]; // flow 3단계
    };
    cta: { heading: string; body: string; button: string };
  };
  footer: { copyright: string };
};
