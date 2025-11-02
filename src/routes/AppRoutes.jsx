import { Routes, Route } from "react-router-dom"
import Note from '../pages/Note'
import CollegeManagement from '../pages/CollegeManagement'
import DCopyChecking from '../pages/DCopyChecking'
import Home from "../pages/Home"
import ContactUs from "../pages/ContactUs"
import About from "../pages/About"
import Event from "../components/CM/Event"
import FeesStruct from "../components/CM/FeesStruct"
import QRAttendace from "../components/CM/QRAttendace"
import Result from "../components/CM/Result"
import Login from '../pages/Login'
import Chatbot from "../components/Chatbot"
import BCA from '../components/Note/BCA'
import BPSC from '../components/Note/BPSC'
import CDS from '../components/Note/CDS'
import IIT from '../components/Note/IIT'
import MTS from '../components/Note/MTS'
import NEET from '../components/Note/Neet'
import StudyPage from "../components/tabs/StudyPage"
import SubjectDetail from "../components/tabs/SubjectDetail"

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/note" element={<Note />} />
      <Route path="/college" element={<CollegeManagement/> }/>
      <Route path='/copycheck' element={<DCopyChecking/>} />
      <Route path="/contactus" element={<ContactUs/>}/>
      <Route path ="/aboutus" element={<About/>} />

      <Route path="/event" element={<Event/>} />
      <Route path="/fees" element={<FeesStruct/>} />
      <Route path="/qrattend" element={<QRAttendace/> }/>
      <Route path='/result' element={<Result/>} />

      <Route path='/login' element={<Login/>} />
      <Route path='/chatbot' element= {<Chatbot/>}/>


      <Route path="/bca" element={<BCA/>} />
      <Route path="/bpsc" element={<BPSC />} />
      <Route path="/cds" element={<CDS/> }/>
      <Route path='/iit' element={<IIT/>} />
      <Route path="/mts" element={<MTS/>}/>
      <Route path ="/neet" element={<NEET/>} />
      
      <Route path="/studypage" element={<StudyPage />} />
      <Route path="/subject/:id" element={<SubjectDetail/>}/>
      
    </Routes>
  )
}