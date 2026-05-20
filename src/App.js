import AboutMe, {Home,Footer,ButtonA,LabelList}from './components/components1'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './components/Navbar';
import React from 'react';
import Counter from './components/stateA';

function App() {
  const names=["Jason","Alice","Midas"];
  return (
    <BrowserRouter>
      <Navbar></Navbar>
      <Counter></Counter>
      <ButtonA name="Jason" age="12" onClick={()=>alert('按钮按下')}></ButtonA>
      <LabelList items={names}></LabelList>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/footer" element={<Footer />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;