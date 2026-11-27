import React from 'react';
import './Statistics.css';

const Statistics = () => {
    return (
        <div className="Statistics">
            <h2>Statistics</h2>
            <table>
                <tbody>
                    <tr>
                        <td>Monday</td>
                        <td>7 hours</td>
                    </tr>
                    <tr>
                        <td>Tuesday</td>
                        <td>8 hours</td>
                    </tr>
                    <tr>
                        <td>Wednesday</td>
                        <td>6 hours</td>
                    </tr>
                    <tr>
                        <td>Thursday</td>
                        <td>7 hours</td>
                    </tr>
                    <tr>
                        <td>Friday</td>
                        <td>9 hours</td>
                    </tr>
                    <tr>
                        <td>Saturday</td>
                        <td>10 hours</td>
                    </tr>
                    <tr>
                        <td>Sunday</td>
                        <td>8 hours</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default Statistics;