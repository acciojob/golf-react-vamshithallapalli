import React, { Component, useState } from "react";
import '../styles/App.css';

class App extends Component {
    constructor(props) {
        super(props)
        this.state = {
            renderBall: false,
            posi : 0,
            ballPosition: { left: "0px" }
        };
        this.renderChoice = this.renderBallOrButton.bind(this)
        this.buttonClickHandler = this.buttonClickHandler.bind(this)
    };

    buttonClickHandler() {
      this.setState({ renderBall: true });
   }
    renderBallOrButton() {
		if (this.state.renderBall) {
		    return <div className="ball" style={this.state.ballPosition}></div>
		} else {
		    return <button onClick={this.buttonClickHandler} >Start</button>
		}
    }

     // Handle Right Arrow key press
    handleKeyDown(event) {
        if (event.keyCode === 39 && this.state.renderBall) { // 39 is ArrowRight
            this.setState(prevState => {
                const currentLeft = parseInt(prevState.ballPosition.left);
                return {
                    ballPosition: { left: `${currentLeft + 5}px` }  // move 5px right
                }
            });
        }
    }

    // bind ArrowRight keydown event
    componentDidMount() {
      document.addEventListener("keydown", this.handleKeyDown);
    }

     // Remove listener to avoid memory leaks
    componentWillUnmount() {
        document.removeEventListener("keydown", this.handleKeyDown);
    }

    renderBallOrButton() {
        if (this.state.renderBall) {
            return <div className="ball" style={this.state.ballPosition}></div>
        } else {
            return <button className="start" onClick={this.buttonClickHandler}>Start</button>
        }
    }

    render() {
        return (
            <div className="playground">
                {this.renderBallOrButton()}
            </div>
        )
    }
}


export default App;
