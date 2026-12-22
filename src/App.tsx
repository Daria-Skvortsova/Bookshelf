import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/home'
import Constructor from './pages/constructor/constructor'
import PersonalAccount from './pages/ personalAccount/ personalAccount'

function App() {


  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/constructor" element={<Constructor/>}/>
      <Route path="/account" element={<PersonalAccount/>}/>
      <Route path='*' element={<Home/>}/>
    </Routes>
  )
}

export default App
