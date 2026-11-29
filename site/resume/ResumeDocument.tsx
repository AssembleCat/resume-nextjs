import { useState } from 'react';
import type { Payload } from '../../payload';
import { IProject, IRow } from '../../payload/types';
import { totalPeriodLabel, uniqueSkills } from '../lib/career';
import { happenedAt, periodLabel } from '../lib/date';
import { parseBracketTag } from '../lib/description';
import { maskSchoolName } from '../lib/format';
import { buildResumeModel } from '../lib/resume';

function ResumeDescriptions({ items }: { items: IRow.Description[] }) {
  if (!items.length) return null;
  return (
    <ul className="resume-descriptions">
      {items.map((item) => {
        const { tag, body } = parseBracketTag(item.content);
        return (
          <li key={item.content}>
            {tag ? <strong>{tag}: </strong> : null}
            {item.href ? <a href={item.href}>{body}</a> : body}
            {item.descriptions?.length ? <ResumeDescriptions items={item.descriptions} /> : null}
          </li>
        );
      })}
    </ul>
  );
}

function ResumeProject({ item, detailed }: { item: IProject.Item; detailed: boolean }) {
  return (
    <article className="resume-project" data-project-id={item.id}>
      <div className="resume-entry-heading">
        <h4>{item.title}</h4>
        <span>{periodLabel(item.startedAt, item.endedAt)}</span>
      </div>
      <p className="resume-project-summary">{item.summary || item.headline}</p>
      {item.outcomes?.length ? (
        <p className="resume-outcomes">{item.outcomes.join(' / ')}</p>
      ) : null}
      <ResumeDescriptions
        items={
          detailed
            ? [...(item.overview || []), ...item.descriptions]
            : item.overview || item.descriptions.slice(0, 1)
        }
      />
      {item.href ? (
        <a className="resume-source" href={item.href}>
          프로젝트 자료
        </a>
      ) : null}
    </article>
  );
}

export function ResumeDocument({
  resume,
  isBlind,
  detailed,
}: {
  resume: Payload;
  isBlind: boolean;
  detailed: boolean;
}) {
  const [sideProjectsExpanded, setSideProjectsExpanded] = useState(false);
  const model = buildResumeModel(resume);
  const sideProjects = model.independentProjects.filter((project) => !project.companyId);
  const otherProjects = model.independentProjects.filter((project) => project.companyId);
  return (
    <main className="resume-paper" id="resume-document">
      <header className="resume-header">
        <p className="resume-role">{model.profile.role}</p>
        <h1>{model.profile.name.title}</h1>
        <p className="resume-headline">{model.profile.headline}</p>
        {model.profile.summary ? <p>{model.profile.summary}</p> : null}
        <div className="resume-contacts">
          {model.profile.contact.map((contact) =>
            contact.link ? (
              <a key={contact.link} href={contact.link}>
                {contact.title || contact.link.replace('https://', '')}
              </a>
            ) : (
              <span key={contact.title}>{contact.title}</span>
            ),
          )}
        </div>
        {!resume.experience.disable ? (
          <p className="resume-skills">
            {!resume.experience.disableTotalPeriod
              ? `총 재직 기간 ${totalPeriodLabel(resume.experience)} / `
              : ''}
            {uniqueSkills(resume.experience).join(', ')}
          </p>
        ) : null}
      </header>
      {model.companies.length ? (
        <section>
          <h2>경력 및 프로젝트</h2>
          {model.companies.map((company) => (
            <section className="resume-company" key={company.id || company.title}>
              <h3>{company.title}</h3>
              {company.positions.map((position) => (
                <div className="resume-position" key={`${position.title}-${position.startedAt}`}>
                  <div className="resume-entry-heading">
                    <strong>{position.title}</strong>
                    <span>{periodLabel(position.startedAt, position.endedAt)}</span>
                  </div>
                  <ResumeDescriptions items={position.descriptions} />
                  {position.skillKeywords?.length ? (
                    <p className="resume-tech">{position.skillKeywords.join(', ')}</p>
                  ) : null}
                </div>
              ))}
              {company.projects.map((item) => (
                <ResumeProject key={item.id || item.title} item={item} detailed={detailed} />
              ))}
            </section>
          ))}
        </section>
      ) : null}
      {otherProjects.length ? (
        <section>
          <h2>기타 프로젝트</h2>
          {otherProjects.map((item) => (
            <ResumeProject key={item.id || item.title} item={item} detailed={detailed} />
          ))}
        </section>
      ) : null}
      {sideProjects.length ? (
        <section className="resume-side-projects" data-expanded={sideProjectsExpanded}>
          <h2>
            <button
              type="button"
              className="resume-section-toggle"
              aria-expanded={sideProjectsExpanded}
              aria-controls="resume-side-projects-content"
              onClick={() => setSideProjectsExpanded((expanded) => !expanded)}
            >
              <span>사이드 프로젝트</span>
              <span className="resume-toggle-label">
                {sideProjects.length}개 {sideProjectsExpanded ? '접기 −' : '펼치기 +'}
              </span>
            </button>
          </h2>
          <div id="resume-side-projects-content" hidden={!sideProjectsExpanded}>
            {sideProjects.map((item) => (
              <ResumeProject key={item.id || item.title} item={item} detailed={detailed} />
            ))}
          </div>
        </section>
      ) : null}
      {model.education.length ? (
        <section className="resume-records">
          <h2>학력</h2>
          {model.education.map((item) => (
            <div className="resume-record" key={item.id || item.title}>
              <div className="resume-entry-heading">
                <h3>{isBlind ? maskSchoolName(item.title) : item.title}</h3>
                <span>{periodLabel(item.startedAt, item.endedAt)}</span>
              </div>
              <p>{item.subTitle}</p>
            </div>
          ))}
        </section>
      ) : null}
      {model.records.length ? (
        <section className="resume-records">
          <h2>수상 및 자격</h2>
          {model.records.map((item) => (
            <div className="resume-record" key={item.id || item.title}>
              <div className="resume-entry-heading">
                <h3>{item.title}</h3>
                <span>{happenedAt(item.startedAt, item.endedAt)}</span>
              </div>
              <p>{item.subTitle}</p>
            </div>
          ))}
        </section>
      ) : null}
    </main>
  );
}
