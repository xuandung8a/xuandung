import { Routes, Route } from 'react-router-dom';

// Layout
import { PageWrapper } from './components/layout/PageWrapper';

import { Home } from './pages/Home';
import { Upload } from './pages/Upload';
import { SelectDocument } from './pages/SelectDocument';
import { Processing } from './pages/Processing';
import { Result } from './pages/Result';
import { Edit } from './pages/Edit';
import { Export } from './pages/Export';
import { Pricing } from './pages/Pricing';
import { Business } from './pages/Business';

// Pages placeholders
// function Pricing() { return <div>Pricing Page</div>; }
function Checkout() { return <div>Checkout Page</div>; }
function Tracking() { return <div>Tracking Page</div>; }
function Dashboard() { return <div>Dashboard Page</div>; }
function MyPhotos() { return <div>My Photos Page</div>; }

function Login() { return <div>Login Page</div>; }
function FAQ() { return <div>FAQ Page</div>; }

function App() {
  return (
    <Routes>
      <Route element={<PageWrapper />}>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/select-document" element={<SelectDocument />} />
        <Route path="/processing" element={<Processing />} />
        <Route path="/result" element={<Result />} />
        <Route path="/edit" element={<Edit />} />
        <Route path="/export" element={<Export />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/photos" element={<MyPhotos />} />
        <Route path="/business" element={<Business />} />
        <Route path="/enterprise" element={<Business />} />
        <Route path="/login" element={<Login />} />
        <Route path="/faq" element={<FAQ />} />
      </Route>
    </Routes>
  );
}

export default App;

