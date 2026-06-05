import React, { useState } from 'react'
import { Field,FieldLabel} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { registerUser } from '@/api/authApi'
import { useNavigate } from 'react-router-dom'

const Register = () => {
  
  const navigate = useNavigate()

  const [userRegister, setUserRegister] = useState({
    name:'',
    email:'',
    password:''
  })
  const handleChange = (e) => {
        setUserRegister({
           ...userRegister,
           [e.target.name] : e.target.value
        })
       

  }

  const handleSubmitForm =  async (e) => {
       e.preventDefault();

       try {
           
        const response = await registerUser(userRegister);
        if(response.status) {
             navigate("/")
             alert("Register Successfully")
        }


       }catch(error) {
         console.log("Not Register", error)
       }
  }

  console.log(userRegister)




  return (
    <>
       <div className='flex justify-center items-center h-screen'>
      <div className='bg-white shadow-md py-12 px-8 w-[25%] h-1/2 m-auto justify-center flex flex-col'>
        <div className='grid grid-rows-2 gap-1 mb-6'>
            <h3 className='font-bold text-base'>Register as New User </h3>
            <p className='text-neutral-500'>Enter your email below to login to your account</p>
        </div>
        <div className='w-full'>
            <Field className="mb-2">
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input id="name"   name="name" type="text" value={userRegister.name}   onChange={handleChange} className="rounded-lg outline-0"/>
            </Field>
             <Field className="mb-2">
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email"   name="email" type="text" value={userRegister.email}   onChange={handleChange} className="rounded-lg outline-0"/>
            </Field>
            <Field className="mb-2">
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input id="password"  name="password" type="password"  value={userRegister.password}    onChange={handleChange} className="rounded-lg outline-0"/>
            </Field>
        

            <Button onClick={handleSubmitForm} className="rounded-lg block my-6 bg-neutral-800 text-neutral-200 w-full hover:bg-neutral-800/75">Register New User</Button>
        </div>
      </div>
      </div>
    </>
  )
}

export default Register