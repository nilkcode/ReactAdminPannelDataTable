
import { Route, Routes } from 'react-router-dom'
import './index.css'
import MainLayout from './Layout/MainLayout'
import Register from './pages/Register'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import ProductList from './pages/ProductList'
import ProtectedRoute from './componets/ProtectedRoute'

function App() {

  return (
    <> 

      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route element={<MainLayout />}>
          <Route path='/dashboard' element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path='/product-list' element={<ProtectedRoute><ProductList /></ProtectedRoute>} />
        </Route>
      </Routes>


      
    </>
  )
}

export default App
