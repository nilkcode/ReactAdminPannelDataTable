import React from 'react'
import Sidebar from '../componets/Sidebar'
import Header from '../componets/Header'
import Footer from '../componets/Footer'
import { Outlet } from 'react-router-dom'


const MainLayout = ({children}) => {
  return (
    <> 
       <div className='flex'>
           <Sidebar/>
           <div className='screen-container grid grid-rows-[auto_1fr_auto]  h-screen grow' >
              <Header/>
              <main className=' flex flex-col h-full overflow-auto p-2'>
                <Outlet/>
              </main>
              <Footer/>
           </div>
       </div>
    </>
  )
}

export default MainLayout
