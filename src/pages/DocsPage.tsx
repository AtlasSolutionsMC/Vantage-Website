import { useState } from 'react';
import { AlertTriangle, ArrowLeft, ArrowRight, ChevronRight, Info, List } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { DOC_GROUPS, DOC_PAGES, getDocBySlug } from '../data/docs';

interface DocsPageProps {
  slug: string;
  onNavigate: (hash: string) => void;
}

function toSectionId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function DocsPage({ slug, onNavigate }: DocsPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const current = getDocBySlug(slug);
  const currentIndex = DOC_PAGES.findIndex((p) => p.slug === current.slug);
  const prev = currentIndex > 0 ? DOC_PAGES[currentIndex - 1] : null;
  const next = currentIndex < DOC_PAGES.length - 1 ? DOC_PAGES[currentIndex + 1] : null;

  const selectDoc = (nextSlug: string) => {
    setSidebarOpen(false);
    onNavigate(`#/docs/${nextSlug}`);
  };

  const jumpToSection = (heading: string) => {
    const el = document.getElementById(toSectionId(heading));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div className="docs-mobile-bar">
        <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{current.title}</span>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => setSidebarOpen((open) => !open)}
        >
          <List size={15} />
          {sidebarOpen ? 'Hide Menu' : 'Docs Menu'}
        </button>
      </div>

      <div className="docs-shell">
        <aside
          className={`docs-sidebar ${sidebarOpen ? 'open' : ''}`}
          aria-label="Documentation navigation"
        >
          {DOC_GROUPS.map((group) => {
            const pages = DOC_PAGES.filter((page) => page.group === group);
            return (
              <div key={group} className="docs-group">
                <h3 className="docs-group-title">{group}</h3>
                <div className="docs-nav-list">
                  {pages.map((page) => (
                    <a
                      key={page.slug}
                      href={`#/docs/${page.slug}`}
                      className={`docs-nav-link ${page.slug === current.slug ? 'active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        selectDoc(page.slug);
                      }}
                    >
                      {page.title}
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </aside>

        <article className="docs-article">
          <div className="docs-breadcrumb">
            <span>Docs</span>
            <ChevronRight size={12} />
            <span>{current.group}</span>
          </div>

          <h1>{current.title}</h1>
          <p className="docs-lead">{current.lead}</p>

          {current.sections.map((section) => {
            const sectionId = toSectionId(section.heading);
            return (
              <section key={section.heading} id={sectionId} className="docs-section">
                <h2>{section.heading}</h2>

                {section.blocks.map((block, index) => {
                  if (block.type === 'paragraph') {
                    return <p key={index}>{block.text}</p>;
                  }

                  if (block.type === 'list') {
                    return (
                      <ul key={index}>
                        {block.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    );
                  }

                  if (block.type === 'code') {
                    return (
                      <div key={index} style={{ margin: '16px 0 20px' }}>
                        <CodeBlock title={block.title} code={block.code} />
                      </div>
                    );
                  }

                  if (block.type === 'callout') {
                    return (
                      <div
                        key={index}
                        className={`docs-callout ${block.variant === 'warning' ? 'warning' : ''}`}
                      >
                        <span className="docs-callout-icon" aria-hidden="true">
                          {block.variant === 'warning' ? (
                            <AlertTriangle size={16} />
                          ) : (
                            <Info size={16} />
                          )}
                        </span>
                        <div>
                          <strong>{block.title}</strong>
                          <span>{block.text}</span>
                        </div>
                      </div>
                    );
                  }

                  if (block.type === 'table') {
                    return (
                      <div key={index} className="docs-table-wrap">
                        <table className="docs-table">
                          <thead>
                            <tr>
                              {block.headers.map((header) => (
                                <th key={header}>{header}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {block.rows.map((row, rowIndex) => (
                              <tr key={rowIndex}>
                                {row.map((cell, cellIndex) => (
                                  <td key={cellIndex}>{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    );
                  }

                  return null;
                })}
              </section>
            );
          })}

          <nav className="docs-pager" aria-label="Documentation pagination">
            {prev ? (
              <a
                href={`#/docs/${prev.slug}`}
                className="pager-link"
                onClick={(e) => {
                  e.preventDefault();
                  selectDoc(prev.slug);
                }}
              >
                <span className="pager-label">
                  <ArrowLeft size={12} />
                  Previous
                </span>
                <span className="pager-title">{prev.title}</span>
              </a>
            ) : (
              <div />
            )}

            {next ? (
              <a
                href={`#/docs/${next.slug}`}
                className="pager-link next"
                onClick={(e) => {
                  e.preventDefault();
                  selectDoc(next.slug);
                }}
              >
                <span className="pager-label">
                  Next
                  <ArrowRight size={12} />
                </span>
                <span className="pager-title">{next.title}</span>
              </a>
            ) : (
              <div />
            )}
          </nav>
        </article>

        <aside className="docs-toc" aria-label="On this page">
          <h3 className="docs-toc-title">On this page</h3>
          <div className="docs-toc-list">
            {current.sections.map((section) => (
              <button
                key={section.heading}
                type="button"
                className="docs-toc-link"
                onClick={() => jumpToSection(section.heading)}
              >
                {section.heading}
              </button>
            ))}
          </div>
        </aside>
      </div>
    </>
  );
}
