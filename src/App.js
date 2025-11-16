import { Component } from "react";
import { LeaveFeedback } from "./components/LeaveFeedback";
import { Statistics } from "./components/Statistics";
import styled from "styled-components";
import "./App.css";

const Div = styled.div`
background: #98FCCC;
width: 380px;
height: 440px;
padding: 10px 5px;
margin: 20px auto;
border: 1px solid black;
border-radius: 5px;
`

class App extends Component {
  state = {
    good: 0,
    neutral: 0,
    bad: 0,
  };

  getDataGood = () => {
    this.setState((value) => ({
      good: value.good + 1,
    }));
  };

  // getDataNeutral = (value) => { //! так не можна
  //   this.setState({
  //     neutral: value,
  //   });
  // };
  getDataNeutral = () => {
    this.setState((value) => ({
      neutral: value.neutral + 1,
    }));
  };

  getDataBad = () => {
    this.setState((value) => ({
      bad: value.bad + 1,
    }));
  };

  render() {
    const dataForStaristics = this.state;
    return (
      <Div className="App">
        <LeaveFeedback
          getDataGood={this.getDataGood}
          getDataNeutral={this.getDataNeutral}
          getDataBad={this.getDataBad}
        ></LeaveFeedback>
        <Statistics dataForStaristics={dataForStaristics} />
      </Div>
    );
  }
}

export default App;
