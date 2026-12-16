export const PROJECT_CATEGORIES = [
  'Web App',
  'IoT & Embedded',
  'AI & Data',
  'Mobile App',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate project submission form fields (4 required fields + optional URL).
 * @param {{ title: string, category: string, email: string, summary: string, repoUrl?: string }} values
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export function validateProjectForm(values) {
  const errors = {};

  const title = (values.title || '').trim();
  const category = (values.category || '').trim();
  const email = (values.email || '').trim();
  const summary = (values.summary || '').trim();
  const repoUrl = (values.repoUrl || '').trim();

  if (!title) {
    errors.title = 'กรุณากรอกชื่อโครงการ';
  } else if (title.length < 3) {
    errors.title = 'ชื่อโครงการต้องมีความยาวอย่างน้อย 3 ตัวอักษร';
  }

  if (!category) {
    errors.category = 'กรุณาเลือกหมวดหมู่โครงการ';
  }

  if (!email) {
    errors.email = 'กรุณากรอกอีเมลผู้ติดต่อ';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'รูปแบบอีเมลไม่ถูกต้อง (เช่น 6760506030@pnu.ac.th)';
  }

  if (!summary) {
    errors.summary = 'กรุณากรอกรายละเอียดโครงการ';
  } else if (summary.length < 10) {
    errors.summary = 'รายละเอียดโครงการต้องมีอย่างน้อย 10 ตัวอักษร';
  }

  if (repoUrl) {
    try {
      const parsed = new URL(repoUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        errors.repoUrl = 'ลิงก์ต้องขึ้นต้นด้วย http:// หรือ https://';
      }
    } catch {
      errors.repoUrl = 'รูปแบบ URL ของ Repository ไม่ถูกต้อง';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
