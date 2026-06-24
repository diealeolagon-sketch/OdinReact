import Hero from '../components/layout/Hero.jsx'
import RadicationForm from '../components/layout/RadicationForm.jsx'
import Sidebar from '../components/layout/Sidebar.jsx'

function Home() {
  return (
    <div className="flex w-full flex-col lg:flex-row">
      <Sidebar />
      <main className="mx-auto flex w-full max-w-[1232px] flex-col gap-6 px-6 py-12 lg:ml-[164px] lg:mr-0 lg:gap-6 lg:px-0 lg:pb-[30px] lg:pt-[70px]">
        <Hero />
        <RadicationForm />
      </main>
    </div>
  )
}

export default Home
