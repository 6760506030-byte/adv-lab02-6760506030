/**
 * Displays a single project item passed via Props with featured toggle and delete actions.
 * @param {{ project: object, onDelete?: (id: string) => void, onToggleFeatured?: (id: string) => void }} props
 */
export function ProjectCard({ project, onDelete, onToggleFeatured }) {
  console.log('[Render] ProjectCard:', project.title);

  return (
    <article className={`project-card ${project.featured ? 'featured' : ''}`}>
      <div className="project-card-header">
        <span className="category-tag">{project.category}</span>
        {project.featured && <span className="featured-tag">แนะนำ</span>}
      </div>

      <h3 className="project-title">{project.title}</h3>
      <p className="project-summary">{project.summary}</p>

      <div className="project-meta">
        <span>ผู้ติดต่อ: {project.email}</span>
        <span>วันที่: {project.createdAt}</span>
      </div>

      {project.repoUrl && (
        <a
          className="project-link"
          href={project.repoUrl}
          target="_blank"
          rel="noreferrer"
        >
          ดู Repository
        </a>
      )}

      {(onToggleFeatured || onDelete) && (
        <div className="project-actions">
          {onToggleFeatured && (
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => onToggleFeatured(project.id)}
            >
              {project.featured ? 'นำออกจากแนะนำ' : 'ปักหมุดแนะนำ'}
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => onDelete(project.id)}
              aria-label={`ลบโครงการ ${project.title}`}
            >
              ลบโครงการ
            </button>
          )}
        </div>
      )}
    </article>
  );
}
