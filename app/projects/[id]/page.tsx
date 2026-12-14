import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, type PipelineStep, type ProjectFeature, type ProjectMetric } from "../../../data/portfolio";
import ScreenshotCarousel from "./ScreenshotCarousel";

type ProjectDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

function findProject(id: string) {
  return projects.find((project) => project.id === id);
}

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id
  }));
}

export async function generateMetadata({
  params
}: ProjectDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = findProject(id);

  if (!project) {
    return {
      title: "프로젝트를 찾을 수 없습니다"
    };
  }

  return {
    title: `${project.name} | Project Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.name} | Project Case Study`,
      description: project.summary,
      type: "article"
    }
  };
}

type DetailBlockProps = {
  heading?: "h2" | "h3";
  headingId?: string;
};

function ProjectMetrics({ metrics, heading: Heading = "h2", headingId = "metrics-heading" }: DetailBlockProps & { metrics: ProjectMetric[] }) {
  return (
    <section className={Heading === "h2" ? "detail-section" : "case-study-block"} aria-labelledby={headingId}>
      <Heading id={headingId} className="detail-section-title">정량적 검증 성과 지표</Heading>
      <div className="detail-metrics-grid">
        {metrics.map((m) => (
          <div key={m.label} className="detail-metric-card">
            <div className="detail-metric-val">{m.value}</div>
            <div className="detail-metric-lbl">{m.label}</div>
            {m.description && <div className="detail-metric-sub">{m.description}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectPipeline({ pipelineSteps, heading: Heading = "h2", headingId = "pipeline-heading" }: DetailBlockProps & { pipelineSteps: PipelineStep[] }) {
  const ItemHeading = Heading === "h2" ? "h3" : "h4";

  return (
    <section className={Heading === "h2" ? "detail-section" : "case-study-block"} aria-labelledby={headingId}>
      <Heading id={headingId} className="detail-section-title">엔드투엔드 파이프라인 아키텍처</Heading>
      <div className="detail-pipeline-flow">
        {pipelineSteps.map((step) => (
          <div key={step.step} className="pipeline-step-card">
            <div className="pipeline-step-header">
              <span className="pipeline-step-num">{step.step}</span>
              <ItemHeading className="pipeline-step-title">{step.title}</ItemHeading>
            </div>
            <p className="pipeline-step-desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectFeatures({ features, heading: Heading = "h2", headingId = "features-heading" }: DetailBlockProps & { features: ProjectFeature[] }) {
  const ItemHeading = Heading === "h2" ? "h3" : "h4";

  return (
    <section className={Heading === "h2" ? "detail-section" : "case-study-block"} aria-labelledby={headingId}>
      <Heading id={headingId} className="detail-section-title">주요 개발 기능 및 기술 솔루션</Heading>
      <div className="features-container">
        {features.map((feature, idx) => (
          <div key={idx} className="feature-card">
            <div className="feature-card-head">
              <span className="feature-card-index">{String(idx + 1).padStart(2, "0")}</span>
              <div className="feature-card-headings">
                <ItemHeading className="feature-card-title">{feature.title}</ItemHeading>
                <p className="feature-card-description">{feature.description}</p>
              </div>
            </div>

            <div className="feature-card-body">
              <div className="feature-challenge-section">
                <div className="step-badge-wrapper">
                  <span className="step-badge badge-challenge">문제 상황</span>
                </div>
                <div className="step-content text-challenge">{feature.challenge}</div>
              </div>

              <div className="feature-solution-section">
                <div className="solution-group">
                  <div className="step-badge-wrapper">
                    <span className="step-badge badge-solution">해결 방법 &amp; 로직</span>
                  </div>
                  <div className="step-content text-solution">{feature.solution}</div>
                </div>

                <div className="outcome-group">
                  <div className="step-badge-wrapper">
                    <span className="step-badge badge-outcome">결과 및 성과</span>
                  </div>
                  <div className="step-content text-outcome">{feature.outcome}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const currentIndex = projects.findIndex((project) => project.id === id);
  const project = currentIndex !== -1 ? projects[currentIndex] : null;

  if (!project) {
    notFound();
  }

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;
  const { caseStudies, heroOutcome, heroScreenshot } = project;
  const heroLinks = project.heroLinks ?? caseStudies;

  return (
    <main id="main-content" className="detail-page" tabIndex={-1}>
      <div className="detail-container">
        <div className="detail-top-nav">
          <Link href="/#projects" className="detail-back-link">
            <span className="back-arrow">←</span> 프로젝트 목록
          </Link>
        </div>

        <header className={heroScreenshot ? "detail-hero detail-hero--with-screenshot" : "detail-hero"}>
          <div>
            <div className="project-meta-top">
              <span className="project-period">{project.period}</span>
              <span className="project-type-tag">{project.type}</span>
              {project.contributionBadge ? (
                <span className="contribution-badge">{project.contributionBadge}</span>
              ) : null}
            </div>
            <h1 className="detail-title">{project.name}</h1>
            <p className="detail-role">
              <span className="sr-only">담당 역할: </span>
              {project.role}
            </p>
            {heroOutcome ? (
              <p className="detail-hero-outcome">{heroOutcome}</p>
            ) : (
              <p className="detail-summary">{project.summary}</p>
            )}
            {heroLinks?.length ? (
              <nav className="detail-case-nav" aria-label="상세 섹션 바로가기">
                {heroLinks.map(({ id, title }) => (
                  <a key={id} href={`#${id}`}>{title} ↓</a>
                ))}
              </nav>
            ) : null}
          </div>
          {heroScreenshot ? (
            <figure className="detail-hero-screenshot">
              <Image
                src={heroScreenshot.src}
                alt={heroScreenshot.alt}
                width={heroScreenshot.width}
                height={heroScreenshot.height}
                sizes="(min-width: 760px) 240px, 220px"
                loading="eager"
              />
              <figcaption>{heroScreenshot.caption}</figcaption>
            </figure>
          ) : null}
        </header>

        {project.screenshots && project.screenshots.length > 0 ? (
          <section className="detail-section" aria-labelledby="screens-heading">
            <h2 id="screens-heading" className="detail-section-title">앱 화면</h2>
            <ScreenshotCarousel screenshots={project.screenshots} labelledBy="screens-heading" />
          </section>
        ) : null}

        {caseStudies ? (
          caseStudies.map((study) => (
            <section key={study.id} id={study.id} className="detail-section detail-case-study" aria-labelledby={`${study.id}-heading`}>
              <h2 id={`${study.id}-heading`} className="case-study-title">{study.title}</h2>
              <ProjectMetrics metrics={study.metrics} heading="h3" headingId={`${study.id}-metrics`} />
              <ProjectPipeline pipelineSteps={study.pipelineSteps} heading="h3" headingId={`${study.id}-pipeline`} />
              <ProjectFeatures features={study.features} heading="h3" headingId={`${study.id}-features`} />
              <p className="case-study-result">{study.result}</p>
            </section>
          ))
        ) : null}

        {!caseStudies && project.metrics?.length ? <ProjectMetrics metrics={project.metrics} /> : null}

        {!caseStudies && project.pipelineSteps?.length ? <ProjectPipeline pipelineSteps={project.pipelineSteps} /> : null}

        {/* 3. Dual-Repository / Multi-Module Boundaries */}
        {project.repositories && project.repositories.length > 0 ? (
          <section className="detail-section" aria-labelledby="repos-heading">
            <h2 id="repos-heading" className="detail-section-title">저장소 구조 및 공개 범위</h2>
            <div className="detail-repos-grid">
              {project.repositories.map((repo) => (
                <div key={repo.name} className="detail-repo-card">
                  <div className="repo-card-header">
                    <span className="repo-code-icon">⌥</span>
                    <h3 className="repo-card-name">{repo.name}</h3>
                  </div>
                  <p className="repo-card-role">{repo.role}</p>
                  <div className="repo-card-disclosure">
                    <span className="disclosure-tag">공개 범위</span>
                    <span className="disclosure-text">{repo.disclosure}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* 4. Project Background */}
        {project.background ? (
          <section className="detail-section" aria-labelledby="background-heading">
            <h2 id="background-heading" className="detail-section-title">프로젝트 배경</h2>
            <div className="background-block-standalone">
              <p>{project.background}</p>
            </div>
          </section>
        ) : null}

        {/* 6. Problem Definition */}
        {project.problem ? (
          <section className="detail-section" aria-labelledby="problem-heading">
            <h2 id="problem-heading" className="detail-section-title">핵심 문제 및 기술적 제약조건</h2>
            <div className="background-block-standalone problem-block-highlight">
              <p>{project.problem}</p>
            </div>
          </section>
        ) : null}

        {!caseStudies && project.features?.length ? (
          <ProjectFeatures features={project.features} />
        ) : null}

        {/* 8. Result */}
        {project.result ? (
          <section className="detail-section" aria-labelledby="result-heading">
            <h2 id="result-heading" className="detail-section-title">프로젝트 결과 및 성과</h2>
            <div className="background-block-standalone">
              <p>{project.result}</p>
            </div>
          </section>
        ) : null}

        {/* 9. Learning & Engineering Retrospective */}
        {project.learning ? (
          <section className="detail-section" aria-labelledby="learning-heading">
            <h2 id="learning-heading" className="detail-section-title">성장 및 배운 점</h2>
            <div className="learning-block-standalone">
              <p>{project.learning}</p>
            </div>
          </section>
        ) : null}

        {/* 10. Tech Stack Tags */}
        <section className="detail-section" aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="detail-section-title">기술 스택</h2>
          <div className="project-tech-tags detail-tech-tags">
            {project.stack.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* 11. Project Pagination (Prev / Next Project) */}
        <nav className="detail-pagination" aria-label="프로젝트 이동 네비게이션">
          {prevProject ? (
            <Link href={`/projects/${prevProject.id}`} className="pagination-card pagination-prev">
              <span className="pagination-dir">← 이전 프로젝트</span>
              <span className="pagination-title">{prevProject.name}</span>
            </Link>
          ) : (
            <div className="pagination-card pagination-placeholder" aria-hidden="true" />
          )}

          {nextProject ? (
            <Link href={`/projects/${nextProject.id}`} className="pagination-card pagination-next">
              <span className="pagination-dir">다음 프로젝트 →</span>
              <span className="pagination-title">{nextProject.name}</span>
            </Link>
          ) : (
            <div className="pagination-card pagination-placeholder" aria-hidden="true" />
          )}
        </nav>
      </div>
    </main>
  );
}
