// ---------- i18n ----------
// Tech names, chip labels, and diagram nodes stay in language-neutral terms.
// Only prose (headings, captions, labels) is translated.
const I18N = {
  en: {
    lang_flag: "🇰🇷",
    lang_switch: "한국어",
    nav_system: "System",
    nav_work: "Work",
    nav_stack: "Stack",
    nav_contact: "Contact",

    hero_eyebrow: "Backend & AI agent engineer · Seoul",
    hero_title: "Backends that stay boring at a million users.",
    hero_sub:
      "I built ixi-O — LG U+'s first AI call app — from the first commit to 1.3M+ users.",
    hero_cta1: "See the work",
    hero_cta2: "GitHub",

    stat_users: "users",
    stat_calls: "calls processed",
    stat_p99: "API P99",
    stat_ai: "AI tasks / day",

    system_eyebrow: "System",
    system_title: "How ixi-O fits together.",
    system_cap:
      "Node.js → Kotlin/Spring hexagonal MSA on AWS EKS. LLM calls run async through a Redis queue, so the app stays up even when models don't.",

    work_eyebrow: "Work",
    work_title: "A few things I've built.",
    proj1_title: "ixi-O — AI call app, 0→1",
    proj1_line:
      "Designed the backend with no reference; grew it to 1.3M+ users and led the Node.js → Kotlin/Spring migration.",
    proj1_metric: "users",
    proj2_title: "Internal AI agent platform",
    proj2_line:
      "Composite agents callable from any repo, a self-built MCP server, and cmux for multi-agent dev→review→fix loops.",
    proj2_metric: "SDLC automation",
    proj3_title: "Auth & post-quantum security",
    proj3_line:
      "OAuth2/OIDC/JWT with PKCE and carrier SSO, AES-256-GCM, and a PQC-KEM + blockchain scheme.",
    proj3_metric_v: "patent",
    proj3_metric: "filed",

    stack_eyebrow: "Stack",
    stack_title: "What I build with.",
    stack_protocols: "Protocols & security",

    impact_eyebrow: "Impact",
    impact_title: "By the numbers.",
    graph_title: "P99 response time",
    graph_api: "API",
    graph_db: "DB query",
    graph_foot: "Per pod: under 100mcores CPU, under 150MiB memory.",
    m_users: "Users",
    m_req: "Requests / day",
    m_ai: "AI tasks / day",
    m_calls: "Calls processed",
    m_qa: "Manual QA cut",
    m_deploy: "Deploy frequency",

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
    nav_stack: "스택",
    nav_contact: "연락처",

    hero_eyebrow: "백엔드 · AI 에이전트 엔지니어 · 서울",
    hero_title: "100만 사용자에도 지루할 만큼 안정적인 백엔드.",
    hero_sub:
      "LG유플러스 최초의 AI 통화 앱 익시오(ixi-O)를 첫 커밋부터 130만+ 사용자까지 만들었습니다.",
    hero_cta1: "작업 보기",
    hero_cta2: "GitHub",

    stat_users: "사용자",
    stat_calls: "처리한 통화",
    stat_p99: "API P99",
    stat_ai: "일 AI 처리",

    system_eyebrow: "시스템",
    system_title: "익시오는 이렇게 동작합니다.",
    system_cap:
      "AWS EKS 위의 Node.js → Kotlin/Spring 헥사고날 MSA. LLM 호출은 Redis 큐를 통해 비동기로 처리되어, 모델이 불안정해도 앱은 멈추지 않습니다.",

    work_eyebrow: "작업",
    work_title: "제가 만든 것들.",
    proj1_title: "익시오 — AI 통화 앱, 0→1",
    proj1_line:
      "레퍼런스 없이 백엔드를 설계해 130만+ 사용자까지 키웠고, Node.js → Kotlin/Spring 전환을 주도했습니다.",
    proj1_metric: "사용자",
    proj2_title: "사내 AI 에이전트 플랫폼",
    proj2_line:
      "어느 리포에서나 호출하는 composite 에이전트, 자체 MCP 서버, 멀티 에이전트 dev→review→fix 루프 cmux.",
    proj2_metric: "SDLC 자동화",
    proj3_title: "인증 · 양자내성 보안",
    proj3_line:
      "PKCE·통신사 SSO를 포함한 OAuth2/OIDC/JWT, AES-256-GCM, 그리고 PQC-KEM·블록체인 융합 보안.",
    proj3_metric_v: "특허",
    proj3_metric: "출원",

    stack_eyebrow: "스택",
    stack_title: "이런 도구로 만듭니다.",
    stack_protocols: "프로토콜 · 보안",

    impact_eyebrow: "임팩트",
    impact_title: "숫자로 보면.",
    graph_title: "P99 응답 시간",
    graph_api: "API",
    graph_db: "DB 쿼리",
    graph_foot: "Pod 당 CPU 100mcores 미만, 메모리 150MiB 미만.",
    m_users: "사용자",
    m_req: "일 요청 수",
    m_ai: "일 AI 처리",
    m_calls: "처리한 통화",
    m_qa: "수동 QA 절감",
    m_deploy: "배포 주기",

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
["system", "work", "stack", "contact"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});

// ---------- Footer year ----------
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
