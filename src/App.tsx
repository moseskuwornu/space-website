import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './screens/Home';
import Legendary from './screens/Legendary';
import Mythic from './screens/Mythic';
import Expert from './screens/Expert';
import GrandMaster from './screens/GrandMaster';
import Navbar from './components/Navbar';
import './styles/main.css';
import './styles/theme.css';

const App = () => {
  return (
    <Router>
      <div>
        <Navbar />
        <Switch>
          <Route path="/" exact component={Home} />
          <Route path="/legendary" component={Legendary} />
          <Route path="/mythic" component={Mythic} />
          <Route path="/expert" component={Expert} />
          <Route path="/grandmaster" component={GrandMaster} />
        </Switch>
      </div>
    </Router>
  );
};

export default App;