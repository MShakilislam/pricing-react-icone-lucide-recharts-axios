import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const MarksDta = ({ marksData }) => {
    const markDataRes = use(marksData)
    const markData = markDataRes.data
    // data prossesing data chart 
    const marksChartData = markData.map((studentDta) => {
        const student = {
            id: studentDta.id,
            name: studentDta.name,
            physics: studentDta.marks.physics,
            chemistry: studentDta.marks.chemistry,
            math: studentDta.marks.math
        }
        const avg = (student.physics + student.chemistry + student.math) / 3;
        student.avg = avg
        return student
    })
    console.log(marksChartData)
    return (
        <div>
            <BarChart width={800} height={400} data={marksChartData}>
                <XAxis dataKey="name"></XAxis>
                <YAxis></YAxis>
                <Bar dataKey="chemistry" fill='green'></Bar>
                <Bar dataKey="avg" fill='blue'></Bar>
            </BarChart>

        </div>
    );
};

export default MarksDta;