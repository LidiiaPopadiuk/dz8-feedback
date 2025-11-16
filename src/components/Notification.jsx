import { Component } from "react";
import styled from "styled-components";

const StyledDiv = styled.div`
padding: 10px;
background-color: #AFEEEE;
width: 300px;
display: inline-block;
border-radius: 10px;
cursor: pointer;
border: 1px solid black;
margin-top: 40px;
`

export class Notification extends Component {
    render() {
        const message = this.props.message
        return (
            <StyledDiv>
                <h3>{message}</h3>
            </StyledDiv>
        )
    }
}