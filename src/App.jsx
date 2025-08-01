// import Food from './Food.jsx';
// import Goa from './Exp/Goa';
// import Sample from './Exp/Sample';
// import Statemgm from './Statemgm.jsx';
// import Form from './Form.jsx';
// import { ToastContainer } from 'react-toastify';
// import Userpage from './Userpage.jsx';

import Firstpage from "./Routing/Firstpage";
import Fourthpage from "./Routing/Fourthpage";
import Secondpage from "./Routing/Secondpage";
import Thirdpage from "./Routing/Thirdpage";
import { Routes, Route } from "react-router-dom";
import './App.css'
import Navbar from "./Navbar";









function App() {
  return (
    <div className="run">
      <center>
        <Navbar />
        <Routes>
          <Route path='/abc' element={<Firstpage />} />
          <Route path='/xyz' element={<Secondpage />} />
          <Route path='/xxx' element={<Thirdpage />} />
          <Route path='/yyy' element={<Fourthpage />} />


        </Routes>
        {/* <Event /> */}
        {/* <Firstpage />
        <Secondpage />
        <Thirdpage />
        <Fourthpage /> */}

      </center>

      {/* <img src="https://ilarge.lisimg.com/image/27427252/1000full-meenakshi-chaudhary.jpg" /> */}
      {/* <Food name="chicken" />
      <Goa />
      <Statemgm />
      <img src="https://images.filmibeat.com/img/2025/07/cooliemain-1752549810.jpg" />
      <Sample />
      <Form />
      <ToastContainer />
      <Userpage /> */}




    </div>


  );
}

export default App;