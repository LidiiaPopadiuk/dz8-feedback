import { Component } from "react"
import styled from "styled-components"

const Btns = styled.button`
cursor: pointer;
padding: 10px 7px;
background-color: #AFEEEE;
border: 1px solid black;
border-radius: 5px;
`
const Div = styled.div`
display: flex;
gap: 10px;
justify-content: center;
`

export class LeaveFeedback extends Component {

    good = () => {
        this.props.getDataGood()
    }

    // good = () => { //! так не можна 
    //     this.setState((prevState) => {
    //         const newValue = prevState.value + 1
    //         this.props.getDataGood(newValue)
    //         return({
    //             good: newValue
    //         })
    //     })
    // }

    // neutral = () => { //! і так теж
    //     const neutralData = this.props.getDataNeutral
    //     neutralData.setState((prevState) => {
    //         return({
    //             neutral: prevState + 1
    //         })
    //     })
    // }
    neutral = () => {
        this.props.getDataNeutral()
    }
    
    bad = () => {
        this.props.getDataBad()
    }

    render() {
        return (
            <div>
                <h2>Please leave feedback</h2>
                <Div>
                    <Btns onClick={this.good}>Good</Btns>
                    <Btns onClick={this.neutral}>Neutral</Btns>
                    <Btns onClick={this.bad}>Bad</Btns>
                </Div>
            </div>
        )
    }
}