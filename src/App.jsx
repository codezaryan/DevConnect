import { Route, Routes } from "react-router-dom";
import Login from "./components/auth/Login";
import Signup from "./components/auth/Signup";
import Home from "./pages/Home";
import Layout from "./components/Layout";

function App() {

  return (
    <>
    <Routes>
      <Route path="/" element={<Layout/>}>
      <Route path="home" element={<Home/>}/>
      {/* <Route path="feed" element={<Home/>}/>
      <Route path="about" element={<Home/>}/>
      <Route path="contact" element={<Home/>}/> */}
      </Route>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>

    </Routes>
    </>
  );
}

export default App;
