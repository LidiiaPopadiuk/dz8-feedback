import { Component } from "react";
import { Notification } from "./Notification";
import styled from "styled-components";

const TitleStyled = styled.h2`
margin-top: 70px;
`

const Div = styled.div`
background-color: #AFEEEE;
border-radius: 5px;
border: 1px solid black;
width: 270px;
margin: 0 auto;
`

export class Statistics extends Component {

    info = () => {
        const dataForStaristics = this.props.dataForStaristics
        return ({
            Good: dataForStaristics.good,
            Neutral: dataForStaristics.neutral,
            Bad: dataForStaristics.bad,
        })
    }


    countTotalFeedback = () => {
        const data = this.props.dataForStaristics
        return data.good + data.neutral + data.bad
        // return ({ //! якщо я тут так напишу, то потім в positiveFeedBackPercan я не зможу порахувати бо мені приходить маив, тому роблю як вище 
        //     Total: data.good + data.neutral + data.bad
        // })
    }

    countPositiveFeedbackPercentage = () => {
        const totalThis = this.countTotalFeedback()
        const data = this.props.dataForStaristics

        if (totalThis === 0) return 0

        return ({
            PositiveFeedback: Math.round((data.good / totalThis) * 100)
        })
    }

    render() {
        const { Good, Neutral, Bad } = this.info()  //this.info().Good, this.info().Neutral, this.info().Bad - замість цього
        const total = this.countTotalFeedback()
        const { PositiveFeedback } = this.countPositiveFeedbackPercentage()
        return (
            <div>
                <TitleStyled>Statistics:</TitleStyled>
                {total > 0 ?
                    (
                        <Div>
                            <p>Good: {Good}</p>
                            <p>Neutral: {Neutral}</p>
                            <p>Bad: {Bad}</p>
                            <p>Total: {total}</p>
                            <p>Positive feedback: {PositiveFeedback ? PositiveFeedback : 0}%</p> </Div>)
                    : (<Notification message='No feedback given ¯\_(ツ)_/¯'/>)}
            </div>
        )
        //! або  {PositiveFeedback === null ? ' ...%' : ` ${PositiveFeedback}%`} але це якщо тут if (totalThis === 0) return 0 буде null
    }
}
