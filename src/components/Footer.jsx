import { STUDENT_INFO } from '../context/ProjectContext';

/**
 * Application footer displaying course and student identity.
 */
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>{STUDENT_INFO.course}</span>
        <span>
          ผู้จัดทำ: {STUDENT_INFO.name} | รหัสนักศึกษา {STUDENT_INFO.studentId}
        </span>
      </div>
    </footer>
  );
}
