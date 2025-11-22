import { Routes , Route } from 'react-router-dom'
import Home from './components/Pages/Home'
import Team from './components/Pages/Team'
import Contact from './components/Pages/Contact'
import UserForm from './components/Pages/UserForm'
import Calendar from './components/Pages/Calendar'
import FAQ from './components/Pages/FAQ'
import Invoice from './components/Pages/Invoice'
import BarChart from './components/Pages/BarChart'
import PieChart from './components/Pages/PieChart'
import LineChart from './components/Pages/LineChart'
import Geography from './components/Pages/Geography'

function App() {

  return (
    <>
      <Routes>
        <Route path='/home' element={
          <Home />
        }/>
        <Route path='/team' element={
          <Team />
        }/>
        <Route path='/contact' element={
          <Contact />
        }/>
        <Route path='/invoice' element={
          <Invoice />
        }/>
        <Route path='/user' element={
          <UserForm />
        }/>
        <Route path='/calendar' element={
          <Calendar />
        }/>
        {/* <Route path='/FAQ' element={
          <FAQ />
        }/> */}
        <Route path='/bar' element={
          <BarChart />
        }/>
         
        <Route path='/pie' element={
          <PieChart />
        }/>
        
        <Route path='/line' element={
          <LineChart />
        }/>
        
        <Route path='/geography' element={
          <Geography />
        }/>
      </Routes>
    </>
  )
}

export default App
