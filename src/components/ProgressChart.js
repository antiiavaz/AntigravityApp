'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import styles from './ProgressChart.module.css';

export default function ProgressChart({ data, dataKey, color = "#3b82f6", title }) {
    if (!data || data.length === 0) {
        return (
            <div className={`card ${styles.container} ${styles.empty}`}>
                <h3>{title}</h3>
                <p>No data available yet.</p>
            </div>
        );
    }

    // Sort data by date
    const sortedData = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));

    return (
        <div className={`card ${styles.container}`}>
            <h3>{title}</h3>
            <div className={styles.chartWrapper}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={sortedData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                        <XAxis dataKey="date" stroke="#888" tick={{ fontSize: 12 }} />
                        <YAxis stroke="#888" domain={['auto', 'auto']} tick={{ fontSize: 12 }} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#171717', border: '1px solid #404040' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Line
                            type="monotone"
                            dataKey={dataKey}
                            stroke={color}
                            strokeWidth={2}
                            dot={{ fill: color }}
                            activeDot={{ r: 8 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
