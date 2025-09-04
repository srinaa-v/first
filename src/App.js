import './App.css';
import { Link,Routes,Route } from 'react-router-dom';
// import Children from './components/Children';
// import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './pages/Home';
import About from './pages/About';
import Register from './pages/Register';
import Contact from './pages/Contact';

function App() {
  return (
    // <Children name="srinaa" course=" MERN STACK developement" dept="IT"/>
    // <button type='button' className='btn btn-primary'>click...</button>
    <div >
         <h1 style={{textAlign:'center'}}>BIT</h1>
         {/* navbar */}
         <nav>
          <ul style={{listStyle:'none',display:'flex', gap:'20px', justifyContent:'center'}}>
          <li><Link to='/'>Home</Link></li>
          <li><Link to='/about'>About</Link></li>
          <li><Link to='/register'>Register</Link></li>
          <li><Link to='/contact'>Contact</Link></li>
         </ul>
         </nav>
{/* routing */}
          <Routes>
            <Route path='/' element= {<Home />}></Route>
            <Route  path='/about' element= {<About />}></Route>
            <Route  path='/register' element= {<Register />}></Route>
            <Route  path='/contact' element= {<Contact />}></Route>
          </Routes>
    </div>
  )
}

export default App;
