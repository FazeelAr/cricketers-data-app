
import './App.css';
import Form from './components/Form';
import CricketerTable from './components/CricketerTable';
import Header from './components/Header';
import Footer from './components/Footer';
import { Outlet } from 'react-router';


function App() {
  return (
    <div className="bg-gray-800 min-h-screen p-8">
      <Header/>
        <Outlet/>
      <Footer/>
    </div>
  );
}

export default App;
