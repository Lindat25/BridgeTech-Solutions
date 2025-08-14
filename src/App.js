import React, { Component} from 'react';
//import logo from './logo.svg';
import './App.css';
import Greet from './components/Greet'
import Header from './components/Header'

class App extends Component{
  render(){

    return (
    <div className="App">
      <Header/>
    <Greet/>
    </div>
  );
  }
}


export default App;
