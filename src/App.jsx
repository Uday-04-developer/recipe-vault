import React from 'react'
import MainRoutes from './routes/MainRoutes'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div className="min-h-dvh min-w-0 w-full overflow-x-hidden text-gray-50 pb-[env(safe-area-inset-bottom)]">
     

      <Navbar />

       <MainRoutes/>
    </div>
  )
}

export default App