import { Link } from 'react-router-dom';
import { ProjectCard } from '../components/ProjectCard';
import { STUDENT_INFO } from '../context/ProjectContext';
import { useProjects } from '../hooks/useProjects';

/**
 * Home page introducing the Computer Engineering project showcase and summary stats.
 */
export function HomePage() {
  const { projects, stats } = useProjects();
  const featuredProjects = projects.filter((item) => item.featured);

  return (
    <div className="page stack-lg">
      <section className="hero card">
        <div className="hero-badge">{STUDENT_INFO.course}</div>
        <h1>ระบบแนะนำโครงการนักศึกษาวิศวกรรมคอมพิวเตอร์</h1>
        <p className="hero-description">
          เว็บแอปพลิเคชันสำหรับรวบรวมและนำเสนอโครงงานด้านซอฟต์แวร์ ฮาร์ดแวร์ และ AI
          พัฒนาด้วย React + Vite ตามโครงสร้าง Component Architecture, Custom Hook,
          Context API, React Router และทดสอบด้วย Vitest
        </p>

        <div className="student-chip">
          <span>ผู้จัดทำ: {STUDENT_INFO.name}</span>
          <span>รหัสนักศึกษา: {STUDENT_INFO.studentId}</span>
        </div>

        <div className="hero-actions">
          <Link to="/items" className="btn btn-primary">
            จัดการและดูโครงการทั้งหมด
          </Link>
          <Link to="/about" className="btn btn-secondary">
            โครงสร้างสถาปัตยกรรมและข้อมูลผู้จัดทำ
          </Link>
        </div>
      </section>

      <section className="stats-grid" aria-label="สรุปข้อมูลโครงการ">
        <div className="card stat-card">
          <span className="stat-label">โครงการทั้งหมด</span>
          <strong className="stat-value">{stats.totalCount}</strong>
        </div>
        <div className="card stat-card">
          <span className="stat-label">โครงการแนะนำ</span>
          <strong className="stat-value">{stats.featuredCount}</strong>
        </div>
        <div className="card stat-card">
          <span className="stat-label">หมวดหมู่ที่มี</span>
          <strong className="stat-value">{stats.categoryCount}</strong>
        </div>
      </section>

      <section className="stack-md">
        <div className="section-header">
          <h2>โครงการแนะนำ (Featured Projects)</h2>
          <Link to="/items" className="text-link">
            ดูทั้งหมด &rarr;
          </Link>
        </div>

        {featuredProjects.length === 0 ? (
          <div className="card muted-text">
            ยังไม่มีโครงการแนะนำในขณะนี้ สามารถปักหมุดได้ในหน้า Items
          </div>
        ) : (
          <div className="project-grid">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
