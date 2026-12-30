import { Routes, Route, Navigate } from 'react-router-dom';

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
import { Orders } from './pages/Orders';

import { PolicyCenter } from './pages/PolicyCenter';
import { HelpCenter } from './pages/HelpCenter';
import { FAQ } from './pages/FAQ';
import { PaymentSupport } from './pages/PaymentSupport';
import { ReportBug } from './pages/ReportBug';
import { UserGuide } from './pages/UserGuide';
import { About } from './pages/About';
import { Team } from './pages/Team';
import { Technology } from './pages/Technology';
import { PhotoStandards } from './pages/PhotoStandards';
import { News } from './pages/News';
import { NewsDetail } from './pages/NewsDetail';
import { Contact } from './pages/Contact';
import { CreatePhotoGuide } from './pages/CreatePhotoGuide';
import { PhotoVerificationGuide } from './pages/PhotoVerificationGuide';
import { PhotoTypes } from './pages/PhotoTypes';
import { Products } from './pages/Products';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { AuthCallback } from './pages/AuthCallback';

import { FacialDataPolicy } from './pages/FacialDataPolicy';
import { AdminPage } from './pages/AdminPage';
import { StaffPage } from './pages/StaffPage';



// Pages placeholders
function Checkout() { return <div>Checkout Page</div>; }
function Dashboard() { return <div>Dashboard Page</div>; }
function MyPhotos() { return <div>My Photos Page</div>; }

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
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/nhan-vien" element={<StaffPage />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/don-hang" element={<Orders />} />
        <Route path="/tracking" element={<Navigate to="/don-hang" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/photos" element={<MyPhotos />} />
        <Route path="/business" element={<Business />} />
        <Route path="/enterprise" element={<Business />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dang-ky" element={<Register />} />
          <Route path="/quen-mat-khau" element={<ForgotPassword />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        
        {/* About Pages */}
        <Route path="/gioi-thieu" element={<About />} />
        <Route path="/doi-ngu" element={<Team />} />
        <Route path="/cong-nghe" element={<Technology />} />
        <Route path="/cong-nghe-ai" element={<Technology />} />
        <Route path="/tieu-chuan-anh" element={<PhotoStandards />} />
        <Route path="/tuyen-dung" element={<About />} />
        <Route path="/tin-tuc" element={<News />} />
        <Route path="/tin-tuc/:slug" element={<NewsDetail />} />
        <Route path="/lien-he" element={<Contact />} />

        {/* Help Center Pages */}
        <Route path="/faq" element={<FAQ />} />
        <Route path="/huong-dan-chup-anh" element={<PhotoVerificationGuide />} />
        <Route path="/huong-dan-su-dung" element={<UserGuide />} />
        <Route path="/tao-anh-online" element={<HelpCenter />} />
        <Route path="/san-pham" element={<Products />} />
        <Route path="/loai-anh" element={<PhotoTypes />} />
        <Route path="/cach-tao-anh" element={<CreatePhotoGuide />} />
        <Route path="/video-huong-dan" element={<HelpCenter />} />
        <Route path="/huong-dan-thanh-toan" element={<PaymentSupport />} />
        <Route path="/ho-tro-thanh-toan" element={<PaymentSupport />} />
        <Route path="/bao-loi" element={<ReportBug />} />
        <Route path="/bao-cao-loi" element={<ReportBug />} />

        {/* Policy Center Pages */}
        <Route path="/dieu-khoan-su-dung" element={<PolicyCenter />} />
        <Route path="/chinh-sach-bao-mat" element={<PolicyCenter />} />
        <Route path="/chinh-sach-hoan-tien" element={<PolicyCenter />} />
        <Route path="/chinh-sach-thanh-toan" element={<PolicyCenter />} />
        <Route path="/chinh-sach-giao-nhan" element={<PolicyCenter />} />
        <Route path="/chinh-sach-khieu-nai" element={<PolicyCenter />} />
        <Route path="/bao-cao" element={<PolicyCenter />} />
        <Route path="/chinh-sach-api" element={<PolicyCenter />} />
        
        {/* Facial Data Policy */}
        <Route path="/chinh-sach-du-lieu-ca-nhan" element={<PolicyCenter />} />
        <Route path="/chinh-sach-xu-ly-du-lieu" element={<PolicyCenter />} />
        <Route path="/chinh-sach-luu-tru" element={<PolicyCenter />} />
        <Route path="/bao-ve-du-lieu" element={<FacialDataPolicy />} />
      </Route>
    </Routes>
  );
}

export default App;

