import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectForm } from '../components/ProjectForm';
import { StatusBanner } from '../components/StatusBanner';
import { useProjects } from '../hooks/useProjects';
import { PROJECT_CATEGORIES } from '../utils/validation';

/**
 * Items page with search/filter, state simulation controls (Loading/Error/Empty),
 * project list, and multi-field creation form.
 */
export function ItemsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('All');

  const {
    filteredProjects,
    isLoading,
    error,
    deleteProject,
    toggleFeatured,
    reloadProjects,
    simulateError,
    clearProjects,
    resetProjects,
  } = useProjects({ searchTerm, category });

  function handleClearFilters() {
    setSearchTerm('');
    setCategory('All');
    resetProjects();
  }

  return (
    <div className="page stack-lg">
      <div className="section-header">
        <div>
          <h1>รายการโครงการ (Items)</h1>
          <p className="muted-text">
            ค้นหา กรองหมวดหมู่ ทดสอบสถานะ Loading / Error / Empty และเพิ่มโครงการใหม่
          </p>
        </div>

        <div className="toolbar-actions" aria-label="ควบคุมสถานะการแสดงผล">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={reloadProjects}
          >
            ทดสอบ Loading
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={simulateError}
          >
            ทดสอบ Error
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={clearProjects}
          >
            ทดสอบ Empty
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClearFilters}
          >
            รีเซ็ตข้อมูล
          </button>
        </div>
      </div>

      <section className="card filter-bar" aria-label="ค้นหาและกรองโครงการ">
        <div className="form-group">
          <label htmlFor="search-input">ค้นหาโครงการ</label>
          <input
            id="search-input"
            type="search"
            placeholder="ค้นหาจากชื่อโครงการ รายละเอียด หรืออีเมล..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category-filter">กรองตามหมวดหมู่</label>
          <select
            id="category-filter"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">ทั้งหมด</option>
            {PROJECT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="stack-md" aria-label="รายการผลลัพธ์โครงการ">
        {isLoading && (
          <StatusBanner
            type="loading"
            title="กำลังโหลดข้อมูล (Loading)"
            message="กำลังดึงรายการโครงการล่าสุดจากระบบ..."
          />
        )}

        {!isLoading && error && (
          <StatusBanner
            type="error"
            title="เกิดข้อผิดพลาด (Error)"
            message={error}
            actionLabel="ลองใหม่อีกครั้ง"
            onAction={reloadProjects}
          />
        )}

        {!isLoading && !error && filteredProjects.length === 0 && (
          <StatusBanner
            type="empty"
            title="ไม่พบข้อมูลโครงการ (Empty)"
            message="ยังไม่มีรายการโครงการที่ตรงกับเงื่อนไข หรือข้อมูลถูกล้างไว้"
            actionLabel="คืนค่าโครงการตัวอย่าง"
            onAction={handleClearFilters}
          />
        )}

        {!isLoading && !error && filteredProjects.length > 0 && (
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onDelete={deleteProject}
                onToggleFeatured={toggleFeatured}
              />
            ))}
          </div>
        )}
      </section>

      <ProjectForm />
    </div>
  );
}
