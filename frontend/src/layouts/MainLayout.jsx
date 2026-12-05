import Footer from '../components/common/Footer'
import Header from '../components/common/Header'
import WhatsAppButton from '../components/common/WhatsAppButton'

function MainLayout({ children }) {
  return (
    <>
      <Header />
      <div style={{ flex: 1 }}>{children}</div>
      <Footer />
      <WhatsAppButton />
    </>
  )
}

export default MainLayout
