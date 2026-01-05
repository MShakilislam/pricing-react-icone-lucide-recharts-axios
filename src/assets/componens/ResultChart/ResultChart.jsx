import React from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';

const resultData = [
    {
        "id": 1,
        "name": "Rahim",
        "physics": 78,
        "chemistry": 72,
        "math": 85
    },
    {
        "id": 2,
        "name": "Karim",
        "physics": 65,
        "chemistry": 70,
        "math": 68
    },
    {
        "id": 3,
        "name": "Ayesha",
        "physics": 88,
        "chemistry": 91,
        "math": 90
    },
    {
        "id": 4,
        "name": "Nusrat",
        "physics": 74,
        "chemistry": 76,
        "math": 80
    },
    {
        "id": 5,
        "name": "Sakib",
        "physics": 82,
        "chemistry": 79,
        "math": 84
    },
    {
        "id": 6,
        "name": "Tamim",
        "physics": 69,
        "chemistry": 65,
        "math": 72
    },
    {
        "id": 7,
        "name": "Rafi",
        "physics": 90,
        "chemistry": 88,
        "math": 92
    },
    {
        "id": 8,
        "name": "Mim",
        "physics": 71,
        "chemistry": 73,
        "math": 70
    },
    {
        "id": 9,
        "name": "Fahim",
        "physics": 86,
        "chemistry": 84,
        "math": 89
    },
    {
        "id": 10,
        "name": "Sadia",
        "physics": 67,
        "chemistry": 69,
        "math": 75
    }
]



const ResultChart = () => {
    return (
        <div className='bg-amber-200 flex'>
            <div>
                <LineChart width={600} height={300} data={resultData}>
                    <XAxis dataKey="name"></XAxis>
                    <YAxis></YAxis>
                    <Line dataKey="chemistry"></Line>
                    <Line dataKey={"math"} stroke='red'></Line>
                </LineChart>
            </div>
            <div>

            </div>
        </div>
    );
};

export default ResultChart;