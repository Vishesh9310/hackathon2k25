import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import Nav from './components/Nav'
import Footer from './components/Footer'
import chatbot from './assets/chatboticony.png'
import { Link } from 'react-router-dom'


export default function App() {
  return (
    <BrowserRouter>

      <div className="flex flex-col min-h-screen">
        <Nav />

        {/* Content grow */}
        <div className="flex-grow">
          <AppRoutes />
          
        <Link to="/chatbot" className='fixed bottom-4 right-4 w-fit animate-pulse bg-blue-800 rounded-[100%] border-2 border-blue-800'>
          <img src={chatbot} alt="" className='rounded-[100%] h-14 w-14' />
        </Link>
        </div>

        <Footer />

      </div>
    </BrowserRouter>
  );
}