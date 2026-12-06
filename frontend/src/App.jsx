import { Suspense, lazy, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'

// Lazy-loaded route chunks to stay within the initial JS performance budget
const Login = lazy(() => import('./pages/auth/Login'))
const Home = lazy(() => import('./pages/home/Home'))

const LeadershipTeam = lazy(() => import('./pages/about/LeadershipTeam'))
const VisionMission = lazy(() => import('./pages/about/VisionMission'))
const WhyLearnQoch = lazy(() => import('./pages/about/WhyLearnQoch'))

const DownloadBrochure = lazy(() => import('./pages/lead-generation/DownloadBrochure'))
const ScheduleDemo = lazy(() => import('./pages/lead-generation/ScheduleDemo'))
const TryForFree = lazy(() => import('./pages/lead-generation/TryForFree'))

const CareerAssessment = lazy(() => import('./pages/k12/CareerAssessment'))
const Coding = lazy(() => import('./pages/k12/Coding'))
const DigitalMarketing = lazy(() => import('./pages/k12/DigitalMarketing'))
const K12 = lazy(() => import('./pages/k12/K12'))
const LMS = lazy(() => import('./pages/k12/LMS'))
const SchoolERP = lazy(() => import('./pages/k12/SchoolERP'))
const WebsiteManagement = lazy(() => import('./pages/k12/WebsiteManagement'))

const AdmissionManagement = lazy(() => import('./pages/higher-education/AdmissionManagement'))
const DigitalAccreditation = lazy(() => import('./pages/higher-education/DigitalAccreditation'))
const ExamManagement = lazy(() => import('./pages/higher-education/ExamManagement'))
const HigherEducation = lazy(() => import('./pages/higher-education/HigherEducation'))
const HigherEducationERP = lazy(() => import('./pages/higher-education/HigherEducationERP'))
const HostelManagement = lazy(() => import('./pages/higher-education/HostelManagement'))
const NAACAccreditation = lazy(() => import('./pages/higher-education/NAACAccreditation'))
const OutcomeBasedEducation = lazy(() => import('./pages/higher-education/OutcomeBasedEducation'))
const SkillDevelopment = lazy(() => import('./pages/higher-education/SkillDevelopment'))

const BlogCategory = lazy(() => import('./pages/blog/BlogCategory'))
const BlogPost = lazy(() => import('./pages/blog/BlogPost'))
const Blogs = lazy(() => import('./pages/blog/Blogs'))
const Support = lazy(() => import('./pages/support/Support'))

const ROUTE_TITLES = {
  '/': 'Home | LearnQoch',
  '/login/': 'Login | LearnQoch',
  '/vision-and-mission/': 'Vision and Mission | LearnQoch',
  '/why-learnqoch/': 'Why LearnQoch | LearnQoch',
  '/leadership-team/': 'Leadership Team | LearnQoch',
  '/try-for-free/': 'Try for Free | LearnQoch',
  '/schedule-a-demo/': 'Schedule a Demo | LearnQoch',
  '/download-brochure/': 'Download Brochures | LearnQoch',
  '/k-12/': 'K12 | LearnQoch',
  '/lms/': 'LMS | LearnQoch',
  '/school-erp-software/': 'School ERP Software | LearnQoch',
  '/coding/': 'Coding for Schools | LearnQoch',
  '/career-assessment/': 'Career Assessment | LearnQoch',
  '/digital-marketing/': 'Digital Marketing | LearnQoch',
  '/website-management/': 'Website Management | LearnQoch',
  '/higher-educational-institutions-hei/': 'Higher Education | LearnQoch',
  '/higher-education-erp-software/': 'Higher Education ERP Software | LearnQoch',
  '/exam-manegment/': 'Exam Management | LearnQoch',
  '/outcome-based-education/': 'Outcome Based Education | LearnQoch',
  '/naac-accreditation-software/': 'NAAC Accreditation Software | LearnQoch',
  '/skill-development/': 'Skill Development | LearnQoch',
  '/admission-management/': 'LearnQoch Admission Suite | LearnQoch',
  '/blogs/': 'Blogs | LearnQoch',
  '/support/': 'Support | LearnQoch',
}

function ScrollToTopAndTitle() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = ROUTE_TITLES[pathname] || 'LearnQoch'
  }, [pathname])

  return null
}

function RouteFallback() {
  return (
    <div style={{ padding: '48px 20px', textAlign: 'center', color: '#033074' }}>
      Loading...
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTopAndTitle />
      <Suspense fallback={<RouteFallback />}>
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

                  {/* Support & Fallback */}
                  <Route path="/support/" element={<Support />} />
                  <Route path="*" element={<Home />} />
                </Routes>
              </MainLayout>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
