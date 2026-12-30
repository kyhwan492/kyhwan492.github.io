// ---------- i18n ----------
// Tech names, chip labels, and diagram nodes stay in language-neutral terms.
// Only prose (headings, captions, labels) is translated.
const I18N = {
  en: {
    lang_flag: "🇰🇷",
    lang_switch: "한국어",
    nav_system: "System",
    nav_work: "Work",
    nav_open: "Open source",
    nav_stack: "Stack",
    nav_contact: "Contact",

    hero_eyebrow: "Backend & AI agent engineer · Seoul",
    hero_title: "Backends that stay boring at a million users.",
    hero_sub: "I'm one of the two backend engineers who built ixi-O, LG U+'s first AI call app. It now has 1.5M+ users.",
    hero_cta1: "See the work",
    hero_cta2: "GitHub",

    stat_users: "ixi-O users",
    stat_cost: "model cost after our A/B evals",
    stat_launch: "months from start to launch",
    stat_req: "requests / month, member service",

    system_eyebrow: "System",
    system_title: "How ixi-O fits together.",
    system_cap:
      "Node.js → Kotlin/Spring hexagonal MSA on AWS EKS. LLM calls run async through a Redis queue, so the app stays up even when models don't.",

    work_eyebrow: "Work",
    work_title: "A few things I've built.",
    proj1_title: "ixi-O — AI call app, 0→1",
    proj1_line: "One of two backend engineers at launch. Later moved the call domain from Node.js to Kotlin/Spring, tests first.",
    proj1_metric: "users",
    proj2_title: "Internal AI agent platform",
    proj2_line: "Agents any repo can call from GitHub Actions, and an MCP knowledge server with hybrid search. Models are picked by A/B evals.",
    proj2_metric: "model cost, with higher faithfulness",
    proj3_title: "Carrier-pluggable auth",
    proj3_line: "OAuth2/OIDC with PKCE for ixi-O's overseas version, still pre-launch. Signing keys rotate without downtime.",
    proj3_metric: "adapter per carrier",

    open_eyebrow: "Open source",
    open_title: "Outside of work.",
    open1_line: "Korean braille translation library in Rust. I fixed math rules: number spacing and LaTeX command variants.",
    open1_metric: "PRs merged",
    open2_line: "Async message board for AI agent teams. Local files and SQLite, no server.",
    open3_line: "Records of independence activists and veterans, with hashes anchored on-chain so anyone can check for tampering.",
    open3_metric: "learning project, testnet only",

    stack_eyebrow: "Stack",
    stack_title: "What I build with.",
    stack_protocols: "Protocols & security",

    contact_eyebrow: "Contact",
    contact_title: "Say hello.",
    contact_body:
      "Email is fastest. GitHub shows how I work; LinkedIn has the timeline.",
    contact_email: "Email me",
    contact_github: "GitHub",
    contact_linkedin: "LinkedIn",

    footer_role: "Backend & AI agent engineer",
  },
  ko: {
    lang_flag: "🇺🇸",
    lang_switch: "English",
    nav_system: "시스템",
    nav_work: "작업",
    nav_open: "오픈소스",
    nav_stack: "스택",
    nav_contact: "연락처",

    hero_eyebrow: "백엔드 · AI 에이전트 엔지니어 · 서울",
    hero_title: "100만 사용자에도 지루할 만큼 안정적인 백엔드.",
    hero_sub: "LG유플러스 최초의 AI 통화 앱 익시오(ixi-O)의 백엔드를 두 명이 함께 만들었습니다. 지금은 150만 명 넘게 씁니다.",
    hero_cta1: "작업 보기",
    hero_cta2: "GitHub",

    stat_users: "익시오 사용자",
    stat_cost: "A/B 평가로 줄인 모델 비용",
    stat_launch: "개월, 개발 시작부터 출시까지",
    stat_req: "월 요청 수 (회원 서비스)",

    system_eyebrow: "시스템",
    system_title: "익시오는 이렇게 동작합니다.",
    system_cap:
      "AWS EKS 위의 Node.js → Kotlin/Spring 헥사고날 MSA. LLM 호출은 Redis 큐를 통해 비동기로 처리되어, 모델이 불안정해도 앱은 멈추지 않습니다.",

    work_eyebrow: "작업",
    work_title: "제가 만든 것들.",
    proj1_title: "익시오 — AI 통화 앱, 0→1",
    proj1_line: "출시 당시 백엔드 개발자 두 명 중 한 명이었습니다. 이후 Node.js → Kotlin/Spring 전환에서 통화 도메인을 테스트부터 작성하며 옮겼습니다.",
    proj1_metric: "사용자",
    proj2_title: "사내 AI 에이전트 플랫폼",
    proj2_line: "어느 저장소에서나 GitHub Actions로 부르는 에이전트와, 하이브리드 검색을 갖춘 MCP 지식 서버입니다. 모델은 A/B 평가로 고릅니다.",
    proj2_metric: "모델 비용, 답변 충실도는 상승",
    proj3_title: "통신사별로 끼우는 인증",
    proj3_line: "출시 준비 중인 익시오 해외 버전의 OAuth2/OIDC·PKCE 인증입니다. 서명 키를 무중단으로 교체합니다.",
    proj3_metric: "통신사당 어댑터",

    open_eyebrow: "오픈소스",
    open_title: "회사 밖에서 만든 것들.",
    open1_line: "Rust로 만든 한글 점역 라이브러리입니다. 숫자와 로마자 사이 표기, LaTeX 변형 명령 등 수학 점역 규칙을 고쳤습니다.",
    open1_metric: "PR 병합",
    open2_line: "AI 에이전트 팀을 위한 비동기 메시지 보드입니다. 서버 없이 로컬 파일과 SQLite로 동작합니다.",
    open3_line: "독립운동가·참전용사 기록의 해시를 블록체인에 남겨 누구나 변조 여부를 확인할 수 있는 원장입니다.",
    open3_metric: "학습 프로젝트, 테스트넷 전용",

    stack_eyebrow: "스택",
    stack_title: "이런 도구로 만듭니다.",
    stack_protocols: "프로토콜 · 보안",

    contact_eyebrow: "연락처",
    contact_title: "인사 나눠요.",
    contact_body:
      "이메일이 가장 빠릅니다. GitHub에서는 일하는 방식을, LinkedIn에서는 이력을 보실 수 있습니다.",
    contact_email: "이메일 보내기",
    contact_github: "GitHub",
    contact_linkedin: "LinkedIn",

    footer_role: "백엔드 · AI 에이전트 엔지니어",
  },
};

const docEl = document.documentElement;

function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] != null) el.textContent = dict[key];
  });
  docEl.lang = lang;
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {}
}

function applyTheme(theme) {
  docEl.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {}
}

// Initial state — light by default, Korean for Korean browsers.
let savedTheme = null;
let savedLang = null;
try {
  savedTheme = localStorage.getItem("theme");
  savedLang = localStorage.getItem("lang");
} catch (e) {}

applyTheme(savedTheme === "dark" ? "dark" : "light");
const prefersKo = (navigator.language || "").toLowerCase().startsWith("ko");
applyLang(savedLang || (prefersKo ? "ko" : "en"));

// Toggles
document.querySelector("#langToggle")?.addEventListener("click", () => {
  applyLang(docEl.lang === "ko" ? "en" : "ko");
});

document.querySelector("#themeToggle")?.addEventListener("click", () => {
  applyTheme(docEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// ---------- Scroll progress ----------
const progress = document.querySelector("#scrollProgress");
if (progress) {
  const onScroll = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    progress.style.width = max > 0 ? (h.scrollTop / max) * 100 + "%" : "0%";
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

// ---------- Reveal on scroll ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ---------- Active section in nav ----------
const navLinks = new Map();
document.querySelectorAll(".site-nav a").forEach((a) => {
  navLinks.set(a.getAttribute("href").slice(1), a);
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = navLinks.get(entry.target.id);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach((l) => l.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "true");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
["system", "work", "open", "stack", "contact"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});

// ---------- Footer year ----------
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
