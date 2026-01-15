import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FAQ from './components/FAQ';
import AppDownload from './components/AppDownload';
import Footer from './components/Footer';
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <FAQ />
      <AppDownload />
      <Footer />
    </div>
  );
}

export default App;
