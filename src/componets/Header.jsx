import React from 'react'
import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate, useNavigation } from 'react-router-dom'
const Header = () => {

  const navigate = useNavigate()

  const handleLogOut = () => {
      
     localStorage.removeItem("token");
     localStorage.removeItem("user")

     navigate("/")

  }


  return (
    <div className='py-2 px-2 header flex justify-between items-center'>
         <h5 className=''>Header Component Work</h5>
         
         <div>
           <Button className="rounded-xl" title={"LogOut"} onClick={handleLogOut}>  <LogOut /></Button>
         </div>
        
    </div>
  )
}

export default Header
