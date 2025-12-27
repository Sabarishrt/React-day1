import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About ';
import Header from './componenets/Header';
import Footer from './componenets/Footer';
import Contact from './pages/Contact';


function App() {
  return (
    <div>
    <BrowserRouter>
    <Header/>
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/About' element={<About/>}/>
        <Route path='/Contact' element={<Contact/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
   </div> 
    
    
  );
}

export default App;
