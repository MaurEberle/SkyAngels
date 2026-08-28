import { Footer } from '@/components/layout/Footer/Footer'
import { Header } from '@/components/layout/Header/Header'
import { LoadingSpinner } from '@/components/loading/LoadingSpinner/LoadingSpinner'
import { Contact } from '@/components/sections/Contact/Contact'
import { DualWorlds } from '@/components/sections/DualWorlds/DualWorlds'
import { Faq } from '@/components/sections/Faq/Faq'
import { Hero } from '@/components/sections/Hero/Hero'
import { InfoCards } from '@/components/sections/InfoCards/InfoCards'
import { Process } from '@/components/sections/Process/Process'
// import { Showreel } from '@/components/sections/Showreel/Showreel'
import { TrustBar } from '@/components/sections/TrustBar/TrustBar'
import { UseCases } from '@/components/sections/UseCases/UseCases'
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
            <DualWorlds />
            {/* <Showreel /> */}
            <UseCases />
            <InfoCards />
          </div>
          <div className="story-stage">
            <Process />
            <TrustBar />
            <Faq />
          </div>
          <Contact />
        </main>
        <Footer />
      </div>
      <Toaster />
    </>
  )
}
