import { createContext, useCallback, useMemo, useState } from 'react';

export const STUDENT_INFO = {
  name: 'Seefan BaAo',
  studentId: '6760506030',
  email: '6760506030@pnu.ac.th',
  course: '05-104-221 ปฏิบัติการวิศวกรรมคอมพิวเตอร์ขั้นสูง 2',
  labTitle: 'ปฏิบัติการครั้งที่ 2: React Component Architecture, Custom Hook, Context, Router & Vitest',
  githubUrl: 'https://github.com/6760506030-byte/adv-lab01-6760506030',
};

export const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    title: 'Smart Campus IoT Monitor',
    category: 'IoT & Embedded',
    email: '6760506030@pnu.ac.th',
    summary: 'ระบบติดตามอุณหภูมิและความชื้นภายในห้องปฏิบัติการวิศวกรรมคอมพิวเตอร์แบบเรียลไทม์ผ่าน ESP32 และ Web Dashboard',
    repoUrl: 'https://github.com/6760506030-byte/adv-lab01-6760506030',
    featured: true,
    createdAt: '2026-12-01',
  },
  {
    id: 'proj-2',
    title: 'PNU Course Helper Portal',
    category: 'Web App',
    email: '6760506030@pnu.ac.th',
    summary: 'เว็บแอปพลิเคชันแนะนำรายวิชาและวางแผนการเรียนสำหรับนักศึกษาวิศวกรรมคอมพิวเตอร์ด้วย React + Vite',
    repoUrl: 'https://github.com/6760506030-byte/adv-lab01-6760506030',
    featured: true,
    createdAt: '2026-12-04',
  },
  {
    id: 'proj-3',
    title: 'Thai Sign Classifier API',
    category: 'AI & Data',
    email: '6760506030@pnu.ac.th',
    summary: 'โมเดลจำแนกภาพป้ายจราจรภาษาไทยพร้อม API และหน้าเว็บทดสอบผลลัพธ์ความแม่นยำ',
    repoUrl: '',
    featured: false,
    createdAt: '2026-12-10',
  },
];

export const ProjectContext = createContext(null);

/**
 * Provides shared project items, loading/error states, and CRUD actions across routes.
 */
export function ProjectProvider({ children, initialItems = INITIAL_PROJECTS }) {
  const [projects, setProjects] = useState(initialItems);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const addProject = useCallback(async (projectData) => {
    setIsSubmitting(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 120));

    const newItem = {
      id: `proj-${Date.now()}`,
      title: projectData.title.trim(),
      category: projectData.category.trim(),
      email: projectData.email.trim(),
      summary: projectData.summary.trim(),
      repoUrl: (projectData.repoUrl || '').trim(),
      featured: false,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setProjects((prev) => [newItem, ...prev]);
    setIsSubmitting(false);
    return newItem;
  }, []);

  const deleteProject = useCallback((id) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleFeatured = useCallback((id) => {
    setProjects((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, featured: !item.featured } : item
      )
    );
  }, []);

  const reloadProjects = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 200));

    setProjects((prev) => (prev.length > 0 ? prev : INITIAL_PROJECTS));
    setIsLoading(false);
  }, []);

  const simulateError = useCallback(() => {
    setIsLoading(false);
    setError('เกิดข้อผิดพลาดในการเชื่อมต่อข้อมูลโครงการ (Simulated Error State)');
  }, []);

  const clearProjects = useCallback(() => {
    setError(null);
    setProjects([]);
  }, []);

  const resetProjects = useCallback(() => {
    setError(null);
    setIsLoading(false);
    setProjects(INITIAL_PROJECTS);
  }, []);

  const value = useMemo(
    () => ({
      projects,
      isLoading,
      isSubmitting,
      error,
      addProject,
      deleteProject,
      toggleFeatured,
      reloadProjects,
      simulateError,
      clearProjects,
      resetProjects,
    }),
    [
      projects,
      isLoading,
      isSubmitting,
      error,
      addProject,
      deleteProject,
      toggleFeatured,
      reloadProjects,
      simulateError,
      clearProjects,
      resetProjects,
    ]
  );

  return (
    <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>
  );
}
