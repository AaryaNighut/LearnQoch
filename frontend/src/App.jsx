
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Home
import Home from './pages/home/Home'

// About
import VisionMission from './pages/about/VisionMission'
import WhyLearnQoch from './pages/about/WhyLearnQoch'
import LeadershipTeam from './pages/about/LeadershipTeam'

// Lead Generation
import TryForFree from './pages/lead-generation/TryForFree'
import ScheduleDemo from './pages/lead-generation/ScheduleDemo'
import DownloadBrochure from './pages/lead-generation/DownloadBrochure'

// K-12
import K12 from './pages/k12/K12'
import LMS from './pages/k12/LMS'
import SchoolERP from './pages/k12/SchoolERP'
import Coding from './pages/k12/Coding'
import CareerAssessment from './pages/k12/CareerAssessment'
import DigitalMarketing from './pages/k12/DigitalMarketing'
import WebsiteManagement from './pages/k12/WebsiteManagement'

// Higher Education
import HigherEducation from './pages/higher-education/HigherEducation'
import HigherEducationERP from './pages/higher-education/HigherEducationERP'
import ExamManagement from './pages/higher-education/ExamManagement'
import OutcomeBasedEducation from './pages/higher-education/OutcomeBasedEducation'
import NAACAccreditation from './pages/higher-education/NAACAccreditation'
import SkillDevelopment from './pages/higher-education/SkillDevelopment'
import AdmissionManagement from './pages/higher-education/AdmissionManagement'
import DigitalAccreditation from './pages/higher-education/DigitalAccreditation'
import HostelManagement from './pages/higher-education/HostelManagement'

// Blog
import Blogs from './pages/blog/Blogs'
import BlogCategory from './pages/blog/BlogCategory'

// Support
import Support from './pages/support/Support'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* About */}
        <Route path="/vision-and-mission/" element={<VisionMission />} />
        <Route path="/why-learnqoch/" element={<WhyLearnQoch />} />
        <Route path="/leadership-team/" element={<LeadershipTeam />} />

        {/* Lead Generation */}
        <Route path="/try-for-free/" element={<TryForFree />} />
        <Route path="/schedule-a-demo/" element={<ScheduleDemo />} />
        <Route path="/download-brochure/" element={<DownloadBrochure />} />

        {/* K-12 */}
        <Route path="/k-12/" element={<K12 />} />
        <Route path="/lms/" element={<LMS />} />
        <Route path="/school-erp-software/" element={<SchoolERP />} />
        <Route path="/coding/" element={<Coding />} />
        <Route path="/career-assessment/" element={<CareerAssessment />} />
        <Route path="/digital-marketing/" element={<DigitalMarketing />} />
        <Route path="/website-management/" element={<WebsiteManagement />} />

        {/* Higher Education */}
        <Route
          path="/higher-educational-institutions-hei/"
          element={<HigherEducation />}
        />
        <Route
          path="/higher-education-erp-software/"
          element={<HigherEducationERP />}
        />
        <Route path="/exam-manegment/" element={<ExamManagement />} />
        <Route
          path="/outcome-based-education/"
          element={<OutcomeBasedEducation />}
        />
        <Route
          path="/naac-accreditation-software/"
          element={<NAACAccreditation />}
        />
        <Route path="/skill-development/" element={<SkillDevelopment />} />
        <Route
          path="/admission-management/"
          element={<AdmissionManagement />}
        />
        <Route
          path="/digital-accreditation-management-software/"
          element={<DigitalAccreditation />}
        />
        <Route
          path="/best-hostel-management-software-for-colleges/"
          element={<HostelManagement />}
        />

        {/* Blog */}
        <Route path="/blogs/" element={<Blogs />} />
        <Route
          path="/category/learning-management-system-lms/"
          element={<BlogCategory />}
        />

        {/* Support */}
        <Route path="/support/" element={<Support />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
