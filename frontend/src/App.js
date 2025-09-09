import React from 'react';
import Footer from './components/footer';
import Header from './components/header';
import DashboardContent from './pages/DashboardContent';
import Novias from './pages/novias';
import {BrowserRouter as Router, Route, Routes, useLocation} from 'react-router-dom';
import DiseñoProposito from './pages/DconP';
import Couture from './pages/Couture';
import GamaAlta from './pages/GamaAlta';
import Moda from './pages/ModaconIdentidad';
import {AnimatePresence } from 'framer-motion';
import PageWrapper from "./components/PageWrapper";

function AnimatedRoutes(){
  const location = useLocation();

  return(
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path='/' element={<PageWrapper><DashboardContent /></PageWrapper>} />
        <Route path='/Diseño' element={<PageWrapper><DiseñoProposito /></PageWrapper>}/>
        <Route path="/Novias" element={<PageWrapper><Novias /></PageWrapper>} />
        <Route path='/Couture' element={<PageWrapper><Couture /></PageWrapper>}/>
        <Route path='/GamaAlta' element={<PageWrapper><GamaAlta /></PageWrapper>} />
        <Route path='/Modas' element={<PageWrapper><Moda /></PageWrapper>} />
        <Route path='*' element={<PageWrapper>
          <div style={{ textAlign: "center", padding:"100px"}}>
            <h1>404 - Pagina no Encontrada</h1>
          </div>
        </PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
}
/*        <Routes>
          <Route path='*' element={<div style={{textAlign:'center', padding:"100px"}}> <h1>404 - Pagina no encontrada</h1><p>Lo sentimos, esta ruta no existe</p></div>} />
          <Route path='/' element={<DashboardContent />} />
          <Route path='/Diseño' element={<DiseñoProposito />}/>
          <Route path="/Novias" element={<Novias />} />
          <Route path='/Couture' element={<Couture />}/>
          <Route path='/GamaAlta' element={<GamaAlta />} />
          <Route path='/Modas' element={<Moda />} />
        </Routes>
*/
const App = ()=> {
  return(
    <Router>
      <Header />
      <AnimatedRoutes />
      <Footer />
    </Router>
  );
};

export default App;
