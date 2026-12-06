import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'

// Auth
import Login from './pages/auth/Login'

// Home
import Home from './pages/home/Home'

// About
import LeadershipTeam from './pages/about/LeadershipTeam'
import VisionMission from './pages/about/VisionMission'
import WhyLearnQoch from './pages/about/WhyLearnQoch'

// Lead Generation
import DownloadBrochure from './pages/lead-generation/DownloadBrochure'
import ScheduleDemo from './pages/lead-generation/ScheduleDemo'
import TryForFree from './pages/lead-generation/TryForFree'

// K-12
import CareerAssessment from './pages/k12/CareerAssessment'
import Coding from './pages/k12/Coding'
import DigitalMarketing from './pages/k12/DigitalMarketing'
import K12 from './pages/k12/K12'
import LMS from './pages/k12/LMS'
import SchoolERP from './pages/k12/SchoolERP'
import WebsiteManagement from './pages/k12/WebsiteManagement'

// Higher Education
import AdmissionManagement from './pages/higher-education/AdmissionManagement'
import DigitalAccreditation from './pages/higher-education/DigitalAccreditation'
import ExamManagement from './pages/higher-education/ExamManagement'
import HigherEducation from './pages/higher-education/HigherEducation'
import HigherEducationERP from './pages/higher-education/HigherEducationERP'
import HostelManagement from './pages/higher-education/HostelManagement'
import NAACAccreditation from './pages/higher-education/NAACAccreditation'
import OutcomeBasedEducation from './pages/higher-education/OutcomeBasedEducation'
import SkillDevelopment from './pages/higher-education/SkillDevelopment'

// Blog & Support
import BlogCategory from './pages/blog/BlogCategory'
import BlogPost from './pages/blog/BlogPost'
import Blogs from './pages/blog/Blogs'
import Support from './pages/support/Support'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/login/" element={<Login />} />
        <Route
          path="/admission-management/"
          element={<AdmissionManagement />}
        />
        <Route
          path="*"
          element={
            <MainLayout>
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
                <Route path="/category/:slug/" element={<BlogCategory />} />
                <Route
                  path="/digital-marketing-admission-crm-for-educational-institutions/"
                  element={
                    <BlogPost slug="digital-marketing-admission-crm-for-educational-institutions" />
                  }
                />
                <Route
                  path="/atkt-backlog-management-software/"
                  element={<BlogPost slug="atkt-backlog-management-software" />}
                />
                <Route
                  path="/calculate-co-attainment-direct-indirect-methods/"
                  element={
                    <BlogPost slug="calculate-co-attainment-direct-indirect-methods" />
                  }
                />
                <Route
                  path="/manage-timetables-daily-lectures-attendance/"
                  element={
                    <BlogPost slug="manage-timetables-daily-lectures-attendance" />
                  }
                />
                <Route
                  path="/institutional-timetable-planning-guide/"
                  element={
                    <BlogPost slug="institutional-timetable-planning-guide" />
                  }
                />
                <Route
                  path="/top-admission-crm-software-for-school-college-university/"
                  element={
                    <BlogPost slug="top-admission-crm-software-for-school-college-university" />
                  }
                />
                <Route
                  path="/ai-digital-marketing-educational-institutions/"
                  element={
                    <BlogPost slug="ai-digital-marketing-educational-institutions" />
                  }
                />

                {/* Support */}
                <Route path="/support/" element={<Support />} />
              </Routes>
            </MainLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
