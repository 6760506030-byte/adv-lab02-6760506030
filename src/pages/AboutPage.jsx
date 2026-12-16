import { STUDENT_INFO } from '../context/ProjectContext';
import { useProjects } from '../hooks/useProjects';

const HIERARCHY_TREE = `App (BrowserRouter + ProjectProvider)
├── Navbar (useProjects -> stats.totalCount)
├── Routes
│   ├── / & /home -> HomePage (useProjects)
│   │                 └── ProjectCard (Props: project)
│   ├── /items    -> ItemsPage (useProjects + useState)
│   │                 ├── StatusBanner (Props: type, message, onAction)
│   │                 ├── ProjectCard (Props: project, onDelete, onToggleFeatured)
│   │                 └── ProjectForm (useProjects + useState + validateProjectForm)
│   │                       └── StatusBanner (Loading / Validation Error)
│   └── /about    -> AboutPage (useProjects)
└── Footer`;

/**
 * About page displaying student info, course objectives, and component hierarchy.
 */
export function AboutPage() {
  const { stats } = useProjects();

  return (
    <div className="page stack-lg">
      <section className="card stack-md">
        <h1>เกี่ยวกับโครงการและผู้จัดทำ (About)</h1>
        <p className="muted-text">{STUDENT_INFO.labTitle}</p>

        <dl className="info-list">
          <div>
            <dt>รายวิชา</dt>
            <dd>{STUDENT_INFO.course}</dd>
          </div>
          <div>
            <dt>ชื่อ–นามสกุล</dt>
            <dd>{STUDENT_INFO.name}</dd>
          </div>
          <div>
            <dt>รหัสนักศึกษา</dt>
            <dd>{STUDENT_INFO.studentId}</dd>
          </div>
          <div>
            <dt>อีเมล</dt>
            <dd>{STUDENT_INFO.email}</dd>
          </div>
          <div>
            <dt>GitHub Repository</dt>
            <dd>
              <a href={STUDENT_INFO.githubUrl} target="_blank" rel="noreferrer">
                {STUDENT_INFO.githubUrl}
              </a>
            </dd>
          </div>
          <div>
            <dt>จำนวนโครงการใน Context ปัจจุบัน</dt>
            <dd>{stats.totalCount} โครงการ</dd>
          </div>
        </dl>
      </section>

      <section className="card stack-md">
        <h2>Component Hierarchy และโครงสร้างโฟลเดอร์</h2>
        <p className="muted-text">
          จัดแบ่งโฟลเดอร์เป็น <code>components/</code>, <code>pages/</code>,{' '}
          <code>hooks/</code>, <code>utils/</code>, <code>context/</code> และ{' '}
          <code>tests/</code>
        </p>
        <pre className="hierarchy-box">{HIERARCHY_TREE}</pre>
      </section>
    </div>
  );
}
