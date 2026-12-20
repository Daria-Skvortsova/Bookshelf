import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/home/home'
import Constructor from './pages/home/constructor/constructor'

function App() {


  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/constructor" element={<Constructor/>}/>
      <Route path='*' element={<Home/>}/>
    </Routes>
  )
}

export default App
