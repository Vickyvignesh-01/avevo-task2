import { useState } from 'react'
import './App.css'

function App() {

  return (
    <>
      <div className='container'>
        <div className="header">
          <h1>How developers build <br /> real-time <span className='text-grad'>experiences</span></h1>
        </div>
        <div className="sub-header">
          <h5><span className='text-grad'>Conversational AI </span>· Video · Voice · Chat</h5>
        </div>
        <div className="content">
          <h5 className=''>Flexible APIs supported by the only global network <br /> engineered for live interaction.</h5>
        </div>
        <div className='video'>
          <iframe src="https://player.vimeo.com/video/1000447406" width='450px' height='100%' allow='autoplay; fullscreen; picture-in-picture' frameBorder="0"></iframe>
        </div>
        <div className='talktous flex'>
          <p> <a href="#">Talk to Us</a></p>
          <button><span></span>Get Started</button>
        </div>
        <div className='clients flex'>
          <div>
            <p className=''>The expert trusted worldwide
            <br />by 1700+ leading organizations</p>

          </div>
          <div className='clientslogos'>
            <div className='logos'>
              <h5 className="logo1">Logo1</h5>
              <h5 className="logo2">logo2</h5>
              <h5 className="logo3">logo3</h5>
              <h5 className="logo4">logo4</h5>
              <h5 className="logo5">logo5</h5>
              <h5 className="logo1">Logo1</h5>
              <h5 className="logo2">logo2</h5>
              <h5 className="logo3">logo3</h5>
              <h5 className="logo4">logo4</h5>
              <h5 className="logo5">logo5</h5>
            </div>
          </div>
        </div>
      

      </div>
    </>
  )
}

export default App
