import { useContext, useMemo } from 'react';
import { ProjectContext } from '../context/ProjectContext';
/**
 * Custom hook that consumes ProjectContext and computes filtered items & summary stats.
 * @param {{ searchTerm?: string, category?: string }} [filters]
 */
export function useProjects(filters = {}) {
  const context = useContext(ProjectContext);

  if (!context) {
    throw new Error('useProjects must be used inside a ProjectProvider');
  }

  const { searchTerm = '', category = 'All' } = filters;
  const filteredProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return context.projects.filter((project) => {
      const matchesCategory =
        category === 'All' || project.category === category;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        project.title.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.email.toLowerCase().includes(query)
      );
    });
  }, [context.projects, searchTerm, category]);

  const stats = useMemo(() => {
    const categories = new Set(context.projects.map((item) => item.category));
    const featuredCount = context.projects.filter((item) => item.featured).length;

    return {
      totalCount: context.projects.length,
      featuredCount,
      categoryCount: categories.size,
      filteredCount: filteredProjects.length,
    };
  }, [context.projects, filteredProjects.length]);

  return {
    ...context,
    filteredProjects,
    stats,
  };
}
