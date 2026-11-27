import React from 'react';
import StatisticLine from './StatisticLine';
import './Statistics.css';

const Statistics = ({ day, good, neutral, bad, totalGood, totalNeutral, totalBad }) => {
    if (totalGood + totalNeutral + totalBad === 0) {
        return (<p>No data collected yet</p>);
    }

    const dayHasData = good + neutral + bad > 0;

    //if(!dayHasData) {
    //    return <p>No data collected for {day}</p>; 
    //} doesn't work for some reason

    return (
        <div className="Statistics">
            {dayHasData && (
                <>
                    <h2>{day}</h2>
                    <table>
                        <tbody>
                            <StatisticLine text="Good" value={good}/>
                            <StatisticLine text="Neutral" value={neutral}/>
                            <StatisticLine text="Bad" value={bad}/>
                        </tbody>
                    </table>
                </>
            )}

            <h2>Week Total</h2>
            <table>
                <tbody>
                    <StatisticLine text="Good" value={totalGood}/>
                    <StatisticLine text="Neutral" value={totalNeutral}/>
                    <StatisticLine text="Bad" value={totalBad} />
                </tbody>
            </table>
        </div>
    );

};

export default Statistics;