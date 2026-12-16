import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { ProjectProvider } from '../context/ProjectContext';

function renderApp(initialRoute = '/home') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <ProjectProvider>
        <App />
      </ProjectProvider>
    </MemoryRouter>
  );
}

describe('Lab 02 React Project Showcase', () => {
  it('1. renders Home page with student identity and Context summary stats', () => {
    renderApp('/home');

    expect(
      screen.getByRole('heading', {
        name: /ระบบแนะนำโครงการนักศึกษาวิศวกรรมคอมพิวเตอร์/i,
      })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/6760506030/).length).toBeGreaterThan(0);
    expect(screen.getByText('Smart Campus IoT Monitor')).toBeInTheDocument();
    expect(screen.getByText('PNU Course Helper Portal')).toBeInTheDocument();
  });

  it('2. navigates across Home, Items, and About routes', async () => {
    const user = userEvent.setup();
    renderApp('/home');

    const nav = screen.getByRole('navigation', { name: /main navigation/i });

    await user.click(within(nav).getByRole('link', { name: /items/i }));
    expect(
      screen.getByRole('heading', { name: /รายการโครงการ \(Items\)/i })
    ).toBeInTheDocument();

    await user.click(within(nav).getByRole('link', { name: /about/i }));
    expect(
      screen.getByRole('heading', {
        name: /เกี่ยวกับโครงการและผู้จัดทำ \(About\)/i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText(/Component Hierarchy/i)).toBeInTheDocument();

    await user.click(within(nav).getByRole('link', { name: /home/i }));
    expect(
      screen.getByRole('heading', {
        name: /ระบบแนะนำโครงการนักศึกษาวิศวกรรมคอมพิวเตอร์/i,
      })
    ).toBeInTheDocument();
  });

  it('3. shows field-level Validation errors when submitting invalid or empty form data', async () => {
    const user = userEvent.setup();
    renderApp('/items');

    await user.click(screen.getByRole('button', { name: /บันทึกโครงการ/i }));

    expect(screen.getByText('กรุณากรอกชื่อโครงการ')).toBeInTheDocument();
    expect(screen.getByText('กรุณาเลือกหมวดหมู่โครงการ')).toBeInTheDocument();
    expect(screen.getByText('กรุณากรอกอีเมลผู้ติดต่อ')).toBeInTheDocument();
    expect(screen.getByText('กรุณากรอกรายละเอียดโครงการ')).toBeInTheDocument();

    await user.type(screen.getByLabelText(/ชื่อโครงการ/i), 'AB');
    await user.type(screen.getByLabelText(/อีเมลผู้ติดต่อ/i), 'invalid-email');
    await user.type(screen.getByLabelText(/รายละเอียดโครงการ/i), 'สั้นไป');
    await user.type(screen.getByLabelText(/ลิงก์ GitHub/i), 'not-a-url');
    await user.click(screen.getByRole('button', { name: /บันทึกโครงการ/i }));

    expect(
      screen.getByText('ชื่อโครงการต้องมีความยาวอย่างน้อย 3 ตัวอักษร')
    ).toBeInTheDocument();
    expect(
      screen.getByText(/รูปแบบอีเมลไม่ถูกต้อง/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText('รายละเอียดโครงการต้องมีอย่างน้อย 10 ตัวอักษร')
    ).toBeInTheDocument();
    expect(
      screen.getByText('รูปแบบ URL ของ Repository ไม่ถูกต้อง')
    ).toBeInTheDocument();
  });

  it('4. submits valid 4+ field form and adds new project to shared Context', async () => {
    const user = userEvent.setup();
    renderApp('/items');

    await user.type(
      screen.getByLabelText(/ชื่อโครงการ/i),
      'Smart Flood Warning Node'
    );
    await user.selectOptions(
      screen.getByLabelText(/หมวดหมู่โครงการ/i),
      'IoT & Embedded'
    );
    await user.type(
      screen.getByLabelText(/อีเมลผู้ติดต่อ/i),
      '6760506030@pnu.ac.th'
    );
    await user.type(
      screen.getByLabelText(/รายละเอียดโครงการ/i),
      'ระบบตรวจวัดระดับน้ำและแจ้งเตือนภัยผ่าน Line Notify แบบอัตโนมัติ'
    );
    await user.type(
      screen.getByLabelText(/ลิงก์ GitHub/i),
      'https://github.com/6760506030-byte/adv-lab01-6760506030'
    );

    await user.click(screen.getByRole('button', { name: /บันทึกโครงการ/i }));

    expect(
      await screen.findByText(/เพิ่มโครงการ "Smart Flood Warning Node" เรียบร้อยแล้ว/i)
    ).toBeInTheDocument();
    expect(screen.getByText('Smart Flood Warning Node')).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: /main navigation/i });
    expect(within(nav).getByText('4')).toBeInTheDocument();
  });

  it('5. displays Empty state when search filter matches no projects and restores on reset', async () => {
    const user = userEvent.setup();
    renderApp('/items');

    const searchInput = screen.getByLabelText(/ค้นหาโครงการ/i);
    await user.type(searchInput, 'ไม่มีโครงการนี้แน่นอน');

    expect(
      screen.getByText(/ไม่พบข้อมูลโครงการ \(Empty\)/i)
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /คืนค่าโครงการตัวอย่าง/i })
    );
    expect(screen.getByText('Smart Campus IoT Monitor')).toBeInTheDocument();
  });

  it('6. displays Loading and Error states and recovers when clicking Retry', async () => {
    const user = userEvent.setup();
    renderApp('/items');

    await user.click(screen.getByRole('button', { name: /ทดสอบ Error/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      /เกิดข้อผิดพลาดในการเชื่อมต่อข้อมูลโครงการ/i
    );

    await user.click(screen.getByRole('button', { name: /ลองใหม่อีกครั้ง/i }));
    expect(
      screen.getByText(/กำลังโหลดข้อมูล \(Loading\)/i)
    ).toBeInTheDocument();

    expect(
      await screen.findByText('Smart Campus IoT Monitor')
    ).toBeInTheDocument();
  });

  it('7. deletes a project card via Props callback and updates Context count', async () => {
    const user = userEvent.setup();
    renderApp('/items');

    expect(screen.getByText('Thai Sign Classifier API')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /ลบโครงการ Thai Sign Classifier API/i })
    );

    expect(
      screen.queryByText('Thai Sign Classifier API')
    ).not.toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: /main navigation/i });
    expect(within(nav).getByText('2')).toBeInTheDocument();
  });
});
