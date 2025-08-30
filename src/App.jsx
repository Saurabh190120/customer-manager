import React from 'react';

import Homepage from './components/Homepage';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import SignupPage from './components/SignupPage';
import LoginPage from './components/LoginPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import CustomerAddForm from './components/CustomerAddForm';
import CustomerList from './components/CustomerList';
const App=()=> {
  return (
  <Router>
<Navbar/>
<Routes>
     <Route path="/" element={ <Homepage/>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      <Route path='/dash' element={<Dashboard/>}></Route>
      <Route path='/add' element={<CustomerAddForm/>}></Route>
      <Route path='/list'element={<CustomerList/>}></Route>
</Routes>
<Footer/>

 </Router>

  );
}

export default App;
