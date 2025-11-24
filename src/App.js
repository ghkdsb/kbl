import {Route, Routes} from 'react-router-dom'
import React from "react";
import Navbar from "./page/Navbar";

import Match from "./page/Match";
import Preview1 from "./page/Preview1";
import Preview2 from "./page/Preview2";
import Preview3 from "./page/Preview3";
import Preview4 from "./page/Preview4";
import Preview5 from "./page/Preview5";
import Preview6 from "./page/Preview6";
import Preview7 from "./page/Preview7";
import Preview8 from "./page/Preview8";
import Preview9 from "./page/Preview9";

import Team from "./page/Team";
import SonoPage from "./page/SonoPage";
import PegaPage from "./page/PegaPage";
import KccPage from "./page/KccPage";
import ThundersPage from "./page/ThundersPage";
import SkPage from "./page/SkPage";
import KtPage from "./page/KtPage";
import RedPage from "./page/RedPage";
import PhoebusPage from "./page/PhoebusPage";
import DbPage from "./page/DbPage";
import LgPage from "./page/LgPage";

import Media from "./page/Media";
import VideoPlayer1 from "./page/VideoPlayer1";
import VideoPlayer2 from "./page/VideoPlayer2";
import VideoPlayer3 from "./page/VideoPlayer3";
import VideoPlayer4 from "./page/VideoPlayer4";
import VideoPlayer5 from "./page/VideoPlayer5";

import Ticket from "./page/Ticket";
import TicketInfo1 from "./page/TicketInfo1";
import TicketInfo2 from "./page/TicketInfo2";
import TicketInfo3 from "./page/TicketInfo3";
import TicketInfo4 from "./page/TicketInfo4";
import TicketInfo5 from "./page/TicketInfo5";
import TicketInfo6 from "./page/TicketInfo6";
import TicketInfo7 from "./page/TicketInfo7";
import TicketInfo8 from "./page/TicketInfo8";
import TicketInfo9 from "./page/TicketInfo9";

import Goods from "./page/Goods";
import GoodsInfo1 from "./page/GoodsInfo1";
import GoodsInfo2 from "./page/GoodsInfo2";
import GoodsInfo3 from "./page/GoodsInfo3";
import GoodsInfo4 from "./page/GoodsInfo4";
import GoodsInfo5 from "./page/GoodsInfo5";
import GoodsInfo6 from "./page/GoodsInfo6";

import Footer from "./page/Footer";

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
      <Route path="/" element ={<Match/>}/>
      <Route path="/Match" element ={<Match/>}/>
      <Route path="/Match/1" element ={<Preview1/>}/>
      <Route path="/Match/2" element ={<Preview2/>}/>
      <Route path="/Match/3" element ={<Preview3/>}/>
      <Route path="/Match/4" element ={<Preview4/>}/>
      <Route path="/Match/5" element ={<Preview5/>}/>
      <Route path="/Match/6" element ={<Preview6/>}/>
      <Route path="/Match/7" element ={<Preview7/>}/>
      <Route path="/Match/8" element ={<Preview8/>}/>
      <Route path="/Match/9" element ={<Preview9/>}/>

      <Route path="/Team" element ={<Team/>}/>
      <Route path="/Team/sono" element ={<SonoPage/>}/>
      <Route path="/Team/pega" element ={<PegaPage/>}/>
      <Route path="/Team/kcc" element ={<KccPage/>}/>
      <Route path="/Team/thunders" element ={<ThundersPage/>}/>
      <Route path="/Team/sk" element ={<SkPage/>}/>
      <Route path="/Team/kt" element ={<KtPage/>}/>
      <Route path="/Team/red" element ={<RedPage/>}/>
      <Route path="/Team/phoebus" element ={<PhoebusPage/>}/>
      <Route path="/Team/db" element ={<DbPage/>}/>
      <Route path="/Team/lg" element ={<LgPage/>}/>

      <Route path="/Media" element ={<Media/>}/>
      <Route path="/Media/video1" element ={<VideoPlayer1/>}/>
      <Route path="/Media/video2" element ={<VideoPlayer2/>}/>
      <Route path="/Media/video3" element ={<VideoPlayer3/>}/>
      <Route path="/Media/video4" element ={<VideoPlayer4/>}/>
      <Route path="/Media/video5" element ={<VideoPlayer5/>}/>

      <Route path="/Ticket" element ={<Ticket/>}/>
      <Route path="/Ticket/info1" element ={<TicketInfo1/>}/>
      <Route path="/Ticket/info2" element ={<TicketInfo2/>}/>
      <Route path="/Ticket/info3" element ={<TicketInfo3/>}/>
      <Route path="/Ticket/info4" element ={<TicketInfo4/>}/>
      <Route path="/Ticket/info5" element ={<TicketInfo5/>}/>
      <Route path="/Ticket/info6" element ={<TicketInfo6/>}/>
      <Route path="/Ticket/info7" element ={<TicketInfo7/>}/>
      <Route path="/Ticket/info8" element ={<TicketInfo8/>}/>
      <Route path="/Ticket/info9" element ={<TicketInfo9/>}/>

      <Route path="/Goods" element ={<Goods/>}/>
      <Route path="/Goods/goods1" element ={<GoodsInfo1/>}/>
      <Route path="/Goods/goods2" element ={<GoodsInfo2/>}/>
      <Route path="/Goods/goods3" element ={<GoodsInfo3/>}/>
      <Route path="/Goods/goods4" element ={<GoodsInfo4/>}/>
      <Route path="/Goods/goods5" element ={<GoodsInfo5/>}/>
      <Route path="/Goods/goods6" element ={<GoodsInfo6/>}/>

      {/* <Route path="/home" element ={<Home/>}/> */}
      </Routes>

      {/*<Home />
      <About/>
      <Location/>*/}
      <Footer/>
    </div>
  );
}

export default App;



/*
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
*/
