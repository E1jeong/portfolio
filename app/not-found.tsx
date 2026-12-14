import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "../data/portfolio";

export const metadata: Metadata = {
  title: `페이지를 찾을 수 없습니다 | ${profile.name}`,
  robots: { index: false }
};

export default function NotFound() {
  return (
    <main id="main-content" className="detail-page" tabIndex={-1}>
      <div className="detail-container not-found">
        <p className="not-found-code">404</p>
        <h1 className="detail-title">페이지를 찾을 수 없습니다</h1>
        <p className="detail-summary">
          주소가 바뀌었거나 없는 페이지입니다. 프로젝트 목록에서 다시 찾아 주세요.
        </p>
        <nav className="not-found-links" aria-label="이동할 페이지">
          <Link href="/#projects" className="detail-back-link">
            <span className="back-arrow" aria-hidden="true">←</span> 프로젝트 목록
          </Link>
          <Link href="/" className="detail-back-link">
            홈으로
          </Link>
        </nav>
      </div>
    </main>
  );
}
