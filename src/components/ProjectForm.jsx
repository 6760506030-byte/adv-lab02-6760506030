import { useState } from 'react';
import { useProjects } from '../hooks/useProjects';
import { PROJECT_CATEGORIES, validateProjectForm } from '../utils/validation';
import { StatusBanner } from './StatusBanner';

const INITIAL_FORM = {
  title: '',
  category: '',
  email: '',
  summary: '',
  repoUrl: '',
};

/**
 * Multi-field project submission form with client-side validation and loading/success feedback.
 */
export function ProjectForm() {
  const { addProject, isSubmitting } = useProjects();
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitSuccess, setSubmitSuccess] = useState('');

  console.log('[Render] ProjectForm');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    setSubmitSuccess('');

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitSuccess('');

    const validation = validateProjectForm(formValues);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const created = await addProject(formValues);
    setFormValues(INITIAL_FORM);
    setSubmitSuccess(`เพิ่มโครงการ "${created.title}" เรียบร้อยแล้ว`);
  }

  const hasValidationErrors = Object.keys(errors).length > 0;

  return (
    <section className="card form-card" aria-labelledby="project-form-heading">
      <h2 id="project-form-heading">เพิ่มโครงการใหม่</h2>
      <p className="muted-text">
        กรอกข้อมูลให้ครบถ้วนอย่างน้อย 4 ฟิลด์หลัก เพื่อทดสอบ Validation และ Context State
      </p>

      {isSubmitting && (
        <StatusBanner
          type="loading"
          title="กำลังบันทึกข้อมูล"
          message="กำลังเพิ่มโครงการเข้าสู่ระบบ..."
        />
      )}

      {hasValidationErrors && (
        <StatusBanner
          type="error"
          title="ข้อมูลไม่ถูกต้อง"
          message="กรุณาตรวจสอบฟิลด์ที่มีข้อความแจ้งเตือนด้านล่าง"
        />
      )}

      {submitSuccess && (
        <div className="status-banner status-success" role="status">
          <p className="status-message">{submitSuccess}</p>
        </div>
      )}

      <form className="project-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="project-title">
            ชื่อโครงการ <span className="required">*</span>
          </label>
          <input
            id="project-title"
            name="title"
            type="text"
            placeholder="เช่น ระบบตรวจจับฝุ่น PM2.5"
            value={formValues.title}
            onChange={handleChange}
            aria-invalid={Boolean(errors.title)}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="project-category">
              หมวดหมู่โครงการ <span className="required">*</span>
            </label>
            <select
              id="project-category"
              name="category"
              value={formValues.category}
              onChange={handleChange}
              aria-invalid={Boolean(errors.category)}
            >
              <option value="">-- เลือกหมวดหมู่ --</option>
              {PROJECT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && (
              <span className="field-error">{errors.category}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="project-email">
              อีเมลผู้ติดต่อ <span className="required">*</span>
            </label>
            <input
              id="project-email"
              name="email"
              type="email"
              placeholder="6760506030@pnu.ac.th"
              value={formValues.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <span className="field-error">{errors.email}</span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="project-summary">
            รายละเอียดโครงการ <span className="required">*</span>
          </label>
          <textarea
            id="project-summary"
            name="summary"
            rows={3}
            placeholder="อธิบายเป้าหมายและเทคโนโลยีที่ใช้ อย่างน้อย 10 ตัวอักษร"
            value={formValues.summary}
            onChange={handleChange}
            aria-invalid={Boolean(errors.summary)}
          />
          {errors.summary && (
            <span className="field-error">{errors.summary}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="project-repo">ลิงก์ GitHub Repository (ไม่บังคับ)</label>
          <input
            id="project-repo"
            name="repoUrl"
            type="url"
            placeholder="https://github.com/6760506030-byte/..."
            value={formValues.repoUrl}
            onChange={handleChange}
            aria-invalid={Boolean(errors.repoUrl)}
          />
          {errors.repoUrl && (
            <span className="field-error">{errors.repoUrl}</span>
          )}
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'กำลังบันทึก...' : 'บันทึกโครงการ'}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setFormValues(INITIAL_FORM);
              setErrors({});
              setSubmitSuccess('');
            }}
          >
            ล้างฟอร์ม
          </button>
        </div>
      </form>
    </section>
  );
}
