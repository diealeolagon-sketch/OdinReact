import { Outlet } from 'react-router-dom'
import Header from './components/layout/Header.jsx'

function App() {
  return (
    <div className="min-h-screen bg-white text-[#333]">
      <Header />
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default App
