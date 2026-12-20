import { useState } from 'react';
import { AlertTriangle, ChevronRight, Info, List } from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { DOC_GROUPS, DOC_PAGES, getDocBySlug } from '../data/docs';

interface DocsPageProps {
  slug: string;
  onNavigate: (hash: string) => void;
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

      <div className="docs-layout">
        <aside className={`docs-sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Documentation navigation">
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
            <ChevronRight size={13} />
            <span>{current.group}</span>
          </div>

          <h1>{current.title}</h1>
          <p className="docs-lead">{current.lead}</p>

          {current.sections.map((section) => (
            <section key={section.heading} className="docs-section">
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
                    <div key={index} style={{ margin: '14px 0 18px' }}>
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
                      {block.variant === 'warning' ? (
                        <AlertTriangle size={18} />
                      ) : (
                        <Info size={18} />
                      )}
                      <div>
                        <strong style={{ display: 'block', marginBottom: 2 }}>{block.title}</strong>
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
          ))}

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
                <span className="pager-label">Previous</span>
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
                <span className="pager-label">Next</span>
                <span className="pager-title">{next.title}</span>
              </a>
            ) : (
              <div />
            )}
          </nav>
        </article>
      </div>
    </>
  );
}
