"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  experience, navigation, profile, projects, skillGroups, skillIconCatalog, technologyIcons,
  type Language, type Localized, type SectionId,
} from "@/data/portfolio";

export type MediaAsset = { name: string; title: string; src: string };
export type PortfolioMedia = { videos: MediaAsset[]; images: MediaAsset[]; audio: MediaAsset[] };
type Props = { media: PortfolioMedia };

function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6" /></>,
    external: <><path d="M13 5h6v6m0-6-9 9" /><path d="M18 13v5H5V6h7" /></>,
    github: <><path d="M9 19c-4 1-4-2-6-3m12 6v-4a3 3 0 0 0-1-3c3-.4 6-1.5 6-6a5 5 0 0 0-1.4-3.5 5 5 0 0 0-.1-3.5s-1-.4-3.5 1.3a13 13 0 0 0-6 0C6.5 1.6 5.5 2 5.5 2a5 5 0 0 0-.1 3.5A5 5 0 0 0 4 9c0 4.5 3 5.6 6 6a3 3 0 0 0-1 3v4" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    linkedin: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7m0-10v.1M11 17v-7m0 3a3 3 0 0 1 6 0v4"/></>,
    facebook: <><path d="M15 21v-8h3l.6-4H15V7.2c0-1.1.4-1.6 1.7-1.6H19V2.2A18 18 0 0 0 16.3 2C12.7 2 11 4 11 7.5V9H8v4h3v8"/></>,
    terminal: <><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m5 0h5"/></>,
    server: <><rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 8h.1M7 17h.1"/></>,
    database: <><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 4 18 4 18 0V5M3 12c0 4 18 4 18 0"/></>,
    layout: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></>,
    download: <><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></>,
    play: <path d="m8 5 11 7-11 7z" fill="currentColor" stroke="none"/>,
    pause: <><rect x="7" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/></>,
    next: <><path d="m5 5 10 7-10 7z" fill="currentColor" stroke="none"/><path d="M18 5v14"/></>,
    prev: <><path d="m19 5-10 7 10 7z" fill="currentColor" stroke="none"/><path d="M6 5v14"/></>,
    volume: <><path d="M4 10v4h3l4 3V7l-4 3z"/><path d="M15 9a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12"/></>,
    mute: <><path d="M4 10v4h3l4 3V7l-4 3zM16 9l5 6m0-6-5 6"/></>,
    close: <path d="M5 5l14 14M19 5 5 19"/>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="2"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4m8-4v4M3 10h18"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    spark: <path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] ?? paths.arrow}</svg>;
}

const ui = {
  vi: {
    portfolio: "PORTFOLIO", available: "SẴN SÀNG KẾT NỐI", hello: "Xin chào, mình là",
    intro: "Sinh viên năm cuối ngành Kỹ thuật phần mềm, quan tâm đến hệ thống full-stack và AI ứng dụng. Mình xây dựng sản phẩm thực tế, từ giao diện đến API và dữ liệu.",
    projects: "Dự án tiêu biểu", contact: "Liên hệ", cv: "Xem CV", cvDownload: "Tải CV", education: "Học vấn", experience: "Kinh nghiệm", featured: "DỰ ÁN CHÍNH", supporting: "DỰ ÁN PHỤ", projectsTitle: "Sản phẩm đã xây dựng", projectNote: "Các dự án full-stack, mobile và game được chọn lọc.",
    experienceTitle: "Kinh nghiệm thực tế", experienceNote: "Các vị trí thực tập và học vấn theo CV.",
    skillsTitle: "Công nghệ & công cụ", skillsNote: "Các nhóm công nghệ và công cụ tôi sử dụng.",
    contactTitle: "Cùng kết nối", contactNote: "Sẵn sàng trao đổi về công việc và các ý tưởng phần mềm.",
    location: "Địa điểm", email: "Email", phone: "Điện thoại", birth: "Ngày sinh", certificate: "Chứng chỉ", scoreSample: "Chưa cập nhật điểm", viewCertificate: "Xem chứng chỉ", repo: "Mã nguồn", years: "2022 — 2027", more: "Chi tiết", homeNote: "Một chút về mình", tech: "Công nghệ", current: "Hiện tại", welcome: "Chào mừng đến với không gian của mình", welcomeNote: "Bật nhạc để bắt đầu cùng không khí Bắc London, hoặc tiếp tục trong im lặng.", enterMusic: "Vào trang & bật nhạc", enterSilent: "Tiếp tục không nhạc", music: "Soundtrack", noMusic: "Chưa có nhạc trong public/audio", mute: "Tắt tiếng", unmute: "Bật tiếng", volume: "Âm lượng", previous: "Bài trước", next: "Bài sau", toggle: "Phát / Tạm dừng", noVideo: "Thêm video vào public/videos", copied: "Đã sao chép", click: "Mở liên kết", noRepo: "Chưa cập nhật", all: "Tất cả", viewProfile: "GitHub", footer: "VICTORIA CONCORDIA CRESCIT",
  },
  en: {
    portfolio: "PORTFOLIO", available: "OPEN TO OPPORTUNITIES", hello: "Hi, I'm",
    intro: "Final-year Software Engineering student focused on full-stack systems and applied AI. I build practical products across UI, APIs and data.",
    projects: "Featured work", contact: "Contact", cv: "View CV", cvDownload: "Download CV", education: "Education", experience: "Experience", featured: "FEATURED PROJECT", supporting: "SIDE PROJECT", projectsTitle: "Selected projects", projectNote: "Selected full-stack, mobile and game projects.",
    experienceTitle: "Professional experience", experienceNote: "Internships and education from my CV.",
    skillsTitle: "Stack & tools", skillsNote: "My development stack and tools.",
    contactTitle: "Let's connect", contactNote: "Open to opportunities and conversations about software.",
    location: "Location", email: "Email", phone: "Phone", birth: "Date of birth", certificate: "Certification", scoreSample: "Score not available", viewCertificate: "View certificate", repo: "Source", years: "2022 — 2027", more: "Details", homeNote: "At a glance", tech: "Technologies", current: "Current focus", welcome: "Welcome to my digital space", welcomeNote: "Start with a North London soundtrack, or explore quietly.", enterMusic: "Enter & play music", enterSilent: "Continue silently", music: "Soundtrack", noMusic: "Add audio to public/audio", mute: "Mute", unmute: "Unmute", volume: "Volume", previous: "Previous", next: "Next", toggle: "Play / Pause", noVideo: "Add a video to public/videos", copied: "Copied", click: "Open link", noRepo: "Not yet linked", all: "All", viewProfile: "GitHub", footer: "VICTORIA CONCORDIA CRESCIT",
  },
};
const loc = (value: Localized, language: Language) => value[language];
const byName = (items: MediaAsset[], prefix: string) => items.find((item) => item.name.toLowerCase().replace(/\.[^.]+$/, "") === prefix.toLowerCase());

function MarqueeText({ value, variant }: { value: string; variant: "title" | "artist" }) {
  const line = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const [overflow, setOverflow] = useState(false);
  useEffect(() => {
    const measure = () => {
      if (line.current && label.current) setOverflow(label.current.getBoundingClientRect().width > line.current.clientWidth + 1);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (line.current) observer.observe(line.current);
    if (label.current) observer.observe(label.current);
    return () => observer.disconnect();
  }, [value]);
  return <div ref={line} className={`marquee-line marquee-${variant}${overflow ? " is-overflowing" : ""}`} title={value}>
    <div className="marquee-track"><span ref={label}>{value}</span>{overflow && <span aria-hidden="true">{value}</span>}</div>
  </div>;
}

function SkillMark({ name }: { name: string }) {
  const icon = skillIconCatalog[name];
  const [failed, setFailed] = useState(false);
  const src = icon?.source === "devicon"
    ? `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon.slug}.svg`
    : icon?.source === "simple"
    ? `https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/${icon.slug}.svg`
    : undefined;
  return <span className="skill-icon-box" aria-hidden="true">
    {src && !failed ? <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} /> : <Icon name="terminal" size={22} />}
  </span>;
}

function Tech({ name }: { name: string }) {
  const slug = technologyIcons[name];
  return <span className="tech-pill">
    <span className="mini-tech-icon">{slug
      ? <img alt="" loading="lazy" width="20" height="20" src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}.svg`} />
      : <Icon name="terminal" size={17}/>}</span>
    {name}
  </span>;
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return <div className="section-heading"><span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span><h2>{title}</h2><p>{subtitle}</p></div>;
}

export default function PortfolioExperience({ media }: Props) {
  const [clock, setClock] = useState<Date | null>(null);
  const [language, setLanguage] = useState<Language>("vi");
  const [section, setSection] = useState<SectionId>("home");
  const [entered, setEntered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [track, setTrack] = useState(0);
  const [video, setVideo] = useState(0);
  const [volume, setVolume] = useState(0.65);
  const [copied, setCopied] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const text = ui[language];
  const audio = [ ...media.audio ].sort((a,b) => Number(Boolean(byName([b], "North_London_Forever"))) - Number(Boolean(byName([a], "North_London_Forever"))));
  const videos = [ ...media.videos ].sort((a,b) => Number(Boolean(byName([b], "North_London_Forever"))) - Number(Boolean(byName([a], "North_London_Forever"))));
  const cover = byName(media.images, "North_London_Forever") ?? media.images[0];
  const activeTrack = audio[track];
  const isNorthLondon = Boolean(activeTrack && byName([activeTrack], "North_London_Forever"));

  useEffect(() => { const tick = () => setClock(new Date()); tick(); const timer = window.setInterval(tick, 1000); return () => window.clearInterval(timer); }, []);
  const year = clock ? new Intl.DateTimeFormat("en", {timeZone: "Asia/Ho_Chi_Minh", year: "numeric"}).format(clock) : "";
  const localTime = clock ? new Intl.DateTimeFormat("en-GB", {timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"}).format(clock) : "--:--:--";
  const sectionIndex = navigation.findIndex(item => item.id === section);
  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume; }, [volume]);
  useEffect(() => {
    if (!entered || !audioRef.current) return;
    if (playing) audioRef.current.play().catch(() => setPlaying(false));
    else audioRef.current.pause();
  }, [playing, track, entered]);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  useEffect(() => {
    if (!entered) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSection("home");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entered]);

  const enter = (withSound: boolean) => {
    setEntered(true);
    if (withSound && audio.length && audioRef.current) {
      // Call play synchronously inside the user's click gesture for autoplay policies.
      audioRef.current.volume = volume;
      void audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };
  const toggleMusic = () => {
    if (!audio.length) return;
    if (playing) { audioRef.current?.pause(); setPlaying(false); }
    else if (audioRef.current) { void audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); }
  };
  const changeTrack = (direction: number) => {
    if (!audio.length) return;
    if (audio.length === 1) { if (audioRef.current) { audioRef.current.currentTime = 0; void audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false)); } return; }
    setTrack((previous) => (previous + direction + audio.length) % audio.length);
  };
  const navigate = (target: SectionId) => {
    setSection(target);
    document.querySelector(".content-scroll")?.scrollTo({ top: 0, behavior: "instant" });
  };
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 1600); }
    catch { window.location.href = `mailto:${profile.email}`; }
  };

  return <div className="site-shell">
    <div className="cinematic-bg" aria-hidden="true">
      {videos.length ? <video key={videos[video]?.src} ref={videoRef} className="background-video" src={videos[video]?.src} poster={cover?.src} autoPlay muted playsInline loop={videos.length === 1} onEnded={() => setVideo((v) => (v + 1) % videos.length)} /> : cover ? <div className="background-poster" style={{ backgroundImage: `url('${cover.src}')` }} /> : <div className="background-gradient" />}
      <div className="background-vignette" /><div className="ambient ambient-a"/><div className="ambient ambient-b"/><div className="grain" />
    </div>

    <div className={`app-layout ${!entered ? "app-locked" : ""}`}>
      <header className="topbar glass">
        <button type="button" className="identity identity-home" onClick={() => navigate("home")} aria-label={language === "vi" ? "Về tổng quan" : "Go to overview"}><img className="identity-logo" src="/brand.svg" alt="Mr.T" width={42} height={42}/><span className="identity-sub">{text.portfolio} {year}</span></button>
        <nav className="topnav" aria-label={language === "vi" ? "Điều hướng chính" : "Main navigation"}>
          {navigation.map((item) => <button key={item.id} type="button" className={`nav-item ${section === item.id ? "is-active" : ""}`} aria-current={section === item.id ? "page" : undefined} onClick={() => navigate(item.id)}>{item[language]}</button>)}
        </nav>
        <div className="top-actions"><span className="header-clock"><time>{localTime}</time><small>GMT+7</small></span><div className="lang-switch" role="group" aria-label="Language"><button className={language === "vi" ? "selected" : ""} onClick={() => setLanguage("vi")}><span className="flag flag-vi" aria-hidden="true">★</span> VI</button><button className={language === "en" ? "selected" : ""} onClick={() => setLanguage("en")}><span className="flag flag-en" aria-hidden="true"/> EN</button></div></div>
      </header>

      <main className="content-frame glass" id="main-content"><div className="content-scroll" key={section}>
        {section === "home" && <div className="home-layout section-appear">
          <div className="home-main"><span className="eyebrow"><span className="eyebrow-line"/>{text.hello}</span><h1 className="hero-name">HỨA VIẾT <span>THÁI</span><i>.</i></h1><p className="hero-role">{loc(profile.role, language)} <span className="role-divider">/</span> {loc(profile.subtitle, language)}</p><p className="hero-description">{text.intro}</p>
            <div className="hero-actions"><button className="primary-button" onClick={() => navigate("projects")}>{text.projects}<Icon name="arrow" size={17}/></button><a className="secondary-button" href={profile.cvUrl} target="_blank" rel="noreferrer">{text.cv}<Icon name="external" size={15}/></a></div>
            <div className="quick-stats"><div><strong>{profile.gpa}</strong><span>GPA</span></div><div><strong>02</strong><span>{text.experience}</span></div><div><strong>{String(projects.length).padStart(2, "0")}</strong><span>{text.projects}</span></div></div>
          </div>
          <aside className="home-aside"><div className="profile-card"><div className="profile-card-top"><span>{text.homeNote}</span><span className="profile-star"><Icon name="spark" size={17}/></span></div><div className="profile-monogram">Mr<span>.</span>T</div><h3>{profile.name}</h3><p>{loc(profile.education, language)} <span>·</span> {profile.educationPeriod}</p><div className="profile-divider"/><a href={`mailto:${profile.email}`} className="profile-line"><Icon name="mail" size={17}/><span>{profile.email}</span><Icon name="arrow" size={15}/></a><div className="profile-line"><Icon name="pin" size={17}/><span>{loc(profile.location, language)}</span></div><div className="profile-links">{profile.facebook ? <a href={profile.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Icon name="facebook"/></a> : <span className="social-placeholder" title={language === "vi" ? "Thêm URL Facebook trong data/portfolio.ts" : "Set Facebook URL in data/portfolio.ts"} aria-label="Facebook: link not configured"><Icon name="facebook"/></span>}<a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github"/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin"/></a><a href={profile.website} target="_blank" rel="noreferrer" aria-label="Website"><Icon name="external"/></a></div></div></aside>
          <div className="home-bottom"><div className="focus-label"><span className="focus-mark"/>{text.current}</div><div className="focus-tech">{["Next.js", "FastAPI", "MongoDB", "BGE-M3"].map((item) => <Tech key={item} name={item}/>)}</div><span className="home-bottom-caption">SOFTWARE ENGINEERING</span></div>
        </div>}

        {section === "projects" && <section className="standard-section section-appear"><SectionHeading eyebrow="01 / WORK" title={text.projectsTitle} subtitle={text.projectNote}/><div className="project-grid">{projects.map((project) => <article className={`project-card ${project.featured ? "project-featured" : ""}`} key={project.id}><div className="project-card-top"><span className="project-number">{project.number} / {project.featured ? text.featured : text.supporting}</span><span className="project-orbit" aria-hidden="true"><Icon name="spark" size={20}/></span></div><h3>{project.name}</h3><span className="project-type">{loc(project.type, language)}</span><p>{loc(project.description, language)}</p><div className="project-tech">{project.stack.map((name) => <Tech key={name} name={name}/>)}</div><div className="project-repos">{project.repos.map((repo) => repo.url ? <a key={repo.label} href={repo.url} target="_blank" rel="noreferrer"><Icon name="github" size={16}/> <span>{repo.url.split("/").pop()}</span></a> : <span key={repo.label} className="repo-disabled" title={text.noRepo}>{repo.label} · —</span>)}</div></article>)}</div></section>}

        {section === "experience" && <section className="standard-section section-appear"><SectionHeading eyebrow="02 / JOURNEY" title={text.experienceTitle} subtitle={text.experienceNote}/><div className="experience-layout"><div className="timeline">{experience.map((item) => <article className="timeline-entry" key={item.company}><div className="timeline-dot"/><span className="timeline-period">{item.period}</span><h3>{loc(item.role, language)}</h3><strong>{item.company}</strong><p>{loc(item.summary, language)}</p></article>)}</div><div className="education-card"><span className="eyebrow">{text.education}</span><h3>Vietnam–Korea University of Information and Communication Technology</h3><p>{loc(profile.education, language)}</p><div className="education-stats"><span>{profile.educationPeriod}</span><strong>GPA {profile.gpa}</strong></div><div className="certificate"><div><span>{text.certificate}</span><strong>TOEIC {profile.toeic}</strong><small>{profile.toeicType}{profile.toeicVerified ? "" : ` · ${text.scoreSample}`}</small></div>{profile.toeicCertificateUrl && <a href={profile.toeicCertificateUrl} target="_blank" rel="noreferrer"><Icon name="external"/></a>}</div></div></div></section>}

        {section === "skills" && <section className="standard-section section-appear"><SectionHeading eyebrow="03 / STACK" title={text.skillsTitle} subtitle={text.skillsNote}/><div className="skills-grid">{skillGroups.map((group) => <article className={`skill-card skill-card--${group.id}`} key={group.id}><div className="skill-heading"><span className="skill-heading-mark"><Icon name={group.icon} size={19}/></span><div><h3>{loc(group.title, language)}</h3></div></div><div className="skill-pills">{group.skills.map((name) => <div className="skill-unit" key={name}><SkillMark name={name}/><span title={name}>{name}</span></div>)}</div></article>)}</div></section>}

        {section === "contact" && <section className="standard-section section-appear"><SectionHeading eyebrow="04 / CONNECT" title={text.contactTitle} subtitle={text.contactNote}/><div className="contact-layout"><div className="contact-feature"><span className="eyebrow">{text.email}</span><h3>{profile.email}</h3><button className="primary-button" onClick={copyEmail}>{copied ? text.copied : "Copy email"}<Icon name={copied ? "check" : "arrow"}/></button><div className="contact-links">{profile.facebook ? <a href={profile.facebook} target="_blank" rel="noreferrer"><Icon name="facebook"/>Facebook<Icon name="external" size={14}/></a> : <span className="contact-link-disabled" title="data/portfolio.ts"><Icon name="facebook"/> Facebook · {text.noRepo}</span>}<a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github"/>GitHub<Icon name="external" size={14}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin"/>LinkedIn<Icon name="external" size={14}/></a><a href={profile.website} target="_blank" rel="noreferrer"><Icon name="external"/>Website<Icon name="external" size={14}/></a></div></div><div className="contact-details"><div><span>{text.phone}</span><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></div><div><span>{text.location}</span><strong>{loc(profile.location, language)}</strong></div>{profile.birthDate && <div><span>{text.birth}</span><strong>{profile.birthDate}</strong></div>}<div><span>{text.cv}</span><a href={profile.cvUrl} target="_blank" rel="noreferrer">{text.cvDownload} <Icon name="download" size={15}/></a></div></div></div></section>}
      </div><div className="section-controls"><button aria-label={language === "vi" ? "Tab trước" : "Previous tab"} disabled={sectionIndex === 0} onClick={() => navigate(navigation[sectionIndex-1].id)}>←</button><span>{sectionIndex+1} / {navigation.length}</span><button aria-label={language === "vi" ? "Tab sau" : "Next tab"} disabled={sectionIndex === navigation.length-1} onClick={() => navigate(navigation[sectionIndex+1].id)}>→</button></div></main>

      <footer className="bottom-bar"><span className="footer-caption">© {year} Mr.T <span className="footer-motto">· {text.footer}</span></span><div className="mini-player glass"><div className="mini-cover" style={cover ? { backgroundImage: `url('${cover.src}')` } : undefined}></div><div className="mini-meta" aria-label={activeTrack ? `${isNorthLondon ? "The Angel (North London Forever)" : activeTrack.title} — ${isNorthLondon ? "Louis Dunford" : "Mr.T Playlist"}` : text.noMusic}>
      {audio.length ? <><MarqueeText value={isNorthLondon ? "The Angel (North London Forever)" : activeTrack?.title ?? ""} variant="title"/><MarqueeText value={isNorthLondon ? "Louis Dunford" : "Mr.T Playlist"} variant="artist"/></> : <span className="mini-no-audio">{text.noMusic}</span>}
      </div><button aria-label={text.previous} onClick={() => changeTrack(-1)} disabled={!audio.length}><Icon name="prev" size={16}/></button><button className="mini-play" aria-label={text.toggle} onClick={toggleMusic} disabled={!audio.length}><Icon name={playing ? "pause" : "play"} size={17}/></button><button aria-label={text.next} onClick={() => changeTrack(1)} disabled={!audio.length}><Icon name="next" size={16}/></button><div className="mini-volume"><Icon name={volume === 0 ? "mute" : "volume"} size={16}/><input aria-label={text.volume} type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))}/></div></div></footer>
    </div>

    <audio ref={audioRef} src={activeTrack?.src} preload="auto" loop onError={() => setPlaying(false)} />
    {!entered && <div className="welcome-overlay" role="dialog" aria-modal="true" aria-labelledby="welcome-heading"><div className="welcome-backdrop"/><div className="welcome-panel glass"><div className="welcome-mark"><Icon name="spark" size={24}/></div><span className="eyebrow">MR.T / PORTFOLIO</span><h2 id="welcome-heading">{text.welcome}</h2><p>{text.welcomeNote}</p><div className="welcome-actions"><button className="primary-button" onClick={() => enter(true)}><Icon name="play" size={16}/>{text.enterMusic}</button><button className="welcome-silent" onClick={() => enter(false)}>{text.enterSilent}<Icon name="arrow" size={15}/></button></div><span className="welcome-signature">VICTORIA CONCORDIA CRESCIT</span></div></div>}
  </div>;
}
