import { Link, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { ItemsPage } from './pages/ItemsPage';

function NotFoundPage() {
  return (
    <div className="page card stack-md">
      <h1>ไม่พบหน้าที่ต้องการ (404)</h1>
      <p className="muted-text">เส้นทาง URL นี้ไม่มีอยู่ในระบบ</p>
      <div>
        <Link to="/home" className="btn btn-primary">
          กลับสู่หน้า Home
        </Link>
      </div>
    </div>
  );
}

/**
 * Root application layout and route configuration.
 */
export function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/items" element={<ItemsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
