import React, { useState } from 'react'
import { Field,FieldLabel} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { loginUser } from '@/api/authApi'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {

  const navigate = useNavigate()


  const [userLogin, setUserLogin] = useState({
    email:'',
    password:'',
  })

  const handleChange = (e) => {
      setUserLogin({
        ...userLogin,
        [e.target.name] :e.target.value
      })
  }

  console.log(userLogin)

  const handleSubmitForm = async (e) => {debugger
      e.preventDefault()
      try{
         const response = await loginUser(userLogin);

         if(response.statusText) {
             const token = response.data.token;
              localStorage.setItem('token', token)

              navigate("/dashboard")
              alert("Login Successfully")
         }
        
        }
      catch(error) {   
        alert("Login Failed ")
        console.log(error)

      }
  } 

  const handleNavigation = () => {
    navigate1("/register")
  }


  return (
    <>
    <div className='flex justify-center items-center h-screen'>
      <div className='bg-white shadow-md py-12 px-8 w-[25%] h-1/2 m-auto justify-center flex flex-col'>
        <div className='grid grid-rows-2 gap-1 mb-6'>
            <h3 className='font-bold text-base'>Login to your acccount</h3>
            <p className='text-neutral-500'>Enter your email below to login to your account</p>
        </div>
        <div className='w-full'>
            <Field className="mb-2">
                <FieldLabel htmlFor="email">Your email address</FieldLabel>
                <Input id="email"   name="email" type="email" value={userLogin.email}   onChange={handleChange} className="rounded-lg outline-0"/>
            </Field>
            <Field className="mb-2">
                <FieldLabel htmlFor="email">Password</FieldLabel>
                <Input id="password"  name="password" type="password"  value={userLogin.password}    onChange={handleChange} className="rounded-lg outline-0"/>
            </Field>
        

            <Button onClick={handleSubmitForm} className="rounded-lg block my-6 bg-neutral-800 text-neutral-200 w-full hover:bg-neutral-800/75">Login</Button>

            <div className='my-4 flex justify-center items-center'>
                <p>Don't Have an account ?  <Link className='text-blue-600 underline'  to="/register">Sign Up</Link></p>
            </div>
        </div>
      </div>
      </div>
    </>
  )
}

export default Login