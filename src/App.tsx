import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Home } from '@/pages/Home';
import { Directory } from '@/pages/Directory';
import { ResourceDetail } from '@/pages/ResourceDetail';


// Placeholder for About page
const About = () => (
  <div className="container mx-auto px-4 py-20">
    <div className="max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-primary">About CBE Resource Center</h1>
      <p className="text-lg mb-4">
        The CBE Resource Center is a dedicated platform for educators, administrators, and policy makers working in Competency-Based Education.
      </p>
      <p className="text-lg mb-4">
        Our mission is to provide high-quality, curated resources that help institutions transition from traditional time-based models to mastery-based systems that prioritize student learning and outcomes.
      </p>
      <h2 className="text-2xl font-bold mt-10 mb-4">What we offer</h2>
      <ul className="list-disc pl-6 space-y-2 text-lg">
        <li>Validated assessment frameworks</li>
        <li>Curriculum design templates</li>
        <li>Pedagogical best practices</li>
        <li>Policy and accreditation guidelines</li>
        <li>Success stories and case studies</li>
      </ul>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/resources" element={<Directory />} />
            <Route path="/resources/:id" element={<ResourceDetail />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-right" richColors />
      </div>
    </Router>
  );
}

export default App;
