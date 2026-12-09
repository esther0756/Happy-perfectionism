"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Heart,
  Home,
  LayoutGrid,
  Menu,
  MessageCircle,
  NotebookPen,
  Sprout,
  Sun,
  X,
} from "lucide-react";
import { BrandMark } from "./illustrations";
import { RestTimerProvider } from "./rest-timer";
import { SaveStatus } from "./ui";

const introPage = { href: "/intro", label: "사이트 소개 및 이용 안내", id: "intro-submenu" };
const typesPage = { href: "/types", label: "다섯 가지 완벽주의", id: "types-submenu" };

const navigation = [
  { href: "/", label: "나의 작은 출발", icon: Home, subpage: introPage },
  { href: "/test", label: "나의 완벽주의 테스트", icon: LayoutGrid, subpage: typesPage },
  { href: "/practice", label: "안정형으로 한 걸음", icon: Sprout },
  { href: "/about-me", label: "나를 알아가는 시간", icon: Heart },
  { href: "/journal", label: "기록하며 실천하기", icon: NotebookPen },
];

function NavigationGroup({ children, page, label, childSelected, selected, closeMenu }: {
  children: React.ReactNode;
  page: typeof typesPage;
  label: string;
  childSelected: boolean;
  selected: boolean;
  closeMenu: () => void;
}) {
  const [expanded, setExpanded] = useState(childSelected || selected);
  return (
    <div className="test-navigation">
      <div className={childSelected ? "test-nav-row within-types" : "test-nav-row"}>
        {children}
        <button
          type="button"
          className="test-nav-toggle"
          aria-expanded={expanded}
          aria-controls={page.id}
          aria-label={`${label} 하위 메뉴 ${expanded ? "접기" : "펼치기"}`}
          onClick={() => setExpanded(!expanded)}
        >
          <ChevronDown size={16} aria-hidden="true" />
        </button>
      </div>
      <div id={page.id} className="test-submenu" hidden={!expanded}>
        <Link href={page.href} className={`nav-link ${childSelected ? "active" : ""}`}
          aria-current={childSelected ? "page" : undefined} onClick={closeMenu}>
          {page === typesPage && <BookOpen size={16} strokeWidth={1.7} />}
          <span>{page.label}</span>
        </Link>
      </div>
    </div>
  );
}

export function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isEntrance = pathname === "/";
  const isIntro = pathname === "/intro" || pathname === "/intro/";
  const showNavigation = !isEntrance && !isIntro;
  const recordPage = ["/journal", "/practice", "/about-me", "/privacy"].some(
    (path) => pathname.startsWith(path),
  );
  const [menuRequested, setMenuOpen] = useState(false);
  const menuOpen = menuRequested && showNavigation;
  const sidebar = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const returnFocus = menuButton.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() =>
      sidebar.current?.querySelector<HTMLAnchorElement>("a")?.focus(),
    );
    const escape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape" && !document.querySelector("dialog[open]"))
        setMenuOpen(false);
    };
    document.addEventListener("keydown", escape);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", escape);
      document.body.style.overflow = previousOverflow;
      returnFocus?.focus();
    };
  }, [menuOpen]);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 721px)");
    const closeOnDesktop = () => {
      if (query.matches) setMenuOpen(false);
    };
    const closeOnHistoryNavigation = () => setMenuOpen(false);
    query.addEventListener("change", closeOnDesktop);
    window.addEventListener("popstate", closeOnHistoryNavigation);
    return () => {
      query.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("popstate", closeOnHistoryNavigation);
    };
  }, []);
  const menuKeys = (event: KeyboardEvent<HTMLElement>) => {
    if (!menuOpen) return;
    if (event.key !== "Tab") return;
    const items = sidebar.current?.querySelectorAll<HTMLElement>(
      "a[href], button:not(:disabled)",
    );
    if (!items?.length) return;
    const first = items[0],
      last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    }
    if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };
  const onTypesPage = pathname.startsWith(typesPage.href);
  const active = onTypesPage ? typesPage : navigation.find((item) =>
    item.href === "/" ? pathname === "/" : pathname.startsWith(item.href),
  );
  const breadcrumb =
    isIntro
      ? (
          <>
            <strong>나의 작은 출발</strong>{" - "}
            <span>{introPage.label}</span>
          </>
        )
      : (active?.label ?? "기록과 개인정보");
  return (
    <div className="app-shell">
      <a href="#main" className="skip-link" hidden={isEntrance}>
        본문으로 건너뛰기
      </a>
      {menuOpen && (
        <button
          className="sidebar-backdrop"
          aria-label="메뉴 닫기"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside
        ref={sidebar}
        hidden={!showNavigation}
        className={`sidebar ${menuOpen ? "open" : ""}`}
        role={menuOpen ? "dialog" : undefined}
        aria-modal={menuOpen || undefined}
        aria-label="사이트 메뉴"
        onKeyDown={menuKeys}
      >
        <Link href="/" className="brand" onClick={() => setMenuOpen(false)}>
          <BrandMark />
          <span>
            행복한 완벽주의
            <small>조금 더 나다운, 조금 더 편안한</small>
          </span>
        </Link>
        <button
          className="mobile-menu-close icon-button"
          aria-label="메뉴 닫기"
          onClick={() => setMenuOpen(false)}
        >
          <X />
        </button>
        <div className="nav-caption">나를 위한 작은 여정</div>
        <nav aria-label="주요 메뉴">
          {navigation.map(({ href, label, icon: Icon, subpage }) => {
            const selected =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            const link = (
              <Link
                key={href}
                href={href}
                className={`nav-link ${selected ? "active" : ""} ${href === "/journal" ? "journal-link" : ""}`}
                aria-current={selected ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <Icon size={19} strokeWidth={1.7} />
                <span>{label}</span>
                {href === "/journal" && <span className="nav-dot" />}
              </Link>
            );
            return subpage ? (
              <NavigationGroup key={`${subpage.id}-${pathname}`} page={subpage} label={label}
                childSelected={pathname.startsWith(subpage.href)} selected={selected}
                closeMenu={() => setMenuOpen(false)}>
                {link}
              </NavigationGroup>
            ) : link;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="little-line" />
            <a className="text-link" href="https://docs.google.com/forms/d/e/1FAIpQLSfuJ-5Njjrdm5OVXsylzIyGY-0bqUSCz6dRzRBwbQxLQX5T-w/viewform"
              target="_blank" rel="noopener noreferrer">
              <MessageCircle size={16} aria-hidden="true" /> 의견 보내기
              <ArrowUpRight size={13} aria-hidden="true" />
              <span className="sr-only">(새 탭)</span>
            </a>
          </div>
          <Link
            href="/privacy"
            className="privacy-link"
            onClick={() => setMenuOpen(false)}
          >
            저장·백업 및 개인정보 <ArrowUpRight size={13} />
          </Link>
        </div>
      </aside>
      <div className={showNavigation ? "main-shell" : undefined} inert={menuOpen}>
        <header className="topbar" hidden={isEntrance}>
          <div className="breadcrumb">
            <button
              hidden={!showNavigation}
              ref={menuButton}
              className="mobile-menu-button icon-button"
              aria-label="메뉴 열기"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={22} />
            </button>
            <span className="breadcrumb-home">나를 위한 공간</span>
            <ChevronRight size={13} />
            <span>{breadcrumb}</span>
          </div>
          <div className="topbar-message">
            {recordPage ? (
              <SaveStatus />
            ) : (
              <>
                <Sun size={17} />
                오늘도, 나의 속도로
              </>
            )}
          </div>
        </header>
        <main id="main" className={isEntrance ? undefined : "main-content"} tabIndex={-1}>
          <RestTimerProvider>{children}</RestTimerProvider>
        </main>
        <footer className="footer" hidden={isEntrance}>
          <span>행복한 완벽주의</span>
          <p>
            대학생들을 위한 자기이해•성장 프로젝트. 서울대학교 사범대학 과목{" "}
            &lt;협력과 성장&gt;에서 제작한 사이트입니다
          </p>
          <Link href="/privacy">개인정보 안내</Link>
        </footer>
      </div>
    </div>
  );
}
