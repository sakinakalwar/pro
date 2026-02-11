import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Home from './Pages/Home';
import Layout from './Pages/Layout';
import Dashboard from './Pages/Dashboard';
import Writearticle from './Pages/Writearticle';
import BlogsTitle from './Pages/BlogsTitle';
import Generateimage from './Pages/Generateimages';
import Removebackground from './Pages/Removebackground';
import Removeobject from './Pages/Removeobject';
import ReviewResume from './Pages/ReviewResume';
import Community from './Pages/Community';

function App() {
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/ai' element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path='Write-article' element={<Writearticle />} />
          <Route path='blog-titles' element={<BlogsTitle />} />
          <Route path='Generate-images' element={<Generateimage />} />
          <Route path='remove-background' element={<Removebackground />} />
          <Route path='remove-object' element={<Removeobject />} />
          <Route path='review-resume' element={<ReviewResume />} />
          <Route path='community' element={<Community />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
