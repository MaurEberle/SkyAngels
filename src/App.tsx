import { Footer } from '@/components/layout/Footer/Footer'
import { Header } from '@/components/layout/Header/Header'
import { LoadingSpinner } from '@/components/loading/LoadingSpinner/LoadingSpinner'
import { Contact } from '@/components/sections/Contact/Contact'
import { Hero } from '@/components/sections/Hero/Hero'
import { InfoBanners } from '@/components/sections/InfoBanners/InfoBanners'
import { InfoCards } from '@/components/sections/InfoCards/InfoCards'
import { Toaster } from '@/components/ui/sonner'
import { useAppLoader } from '@/hooks/useAppLoader'
import './App.scss'

export default function App() {
  const { progress, isReady } = useAppLoader()

  return (
    <>
      <LoadingSpinner progress={progress} visible={!isReady} />
      <div className={`sky-app${isReady ? ' is-ready' : ''}`}>
        <Header />
        <main>
          <Hero />
          <div className="info-stage">
            <InfoCards />
            <InfoBanners />
          </div>
          <Contact />
        </main>
        <Footer />
      </div>
      <Toaster />
    </>
  )
}
