'use client';

import { useState, useEffect } from 'react';
import styles from './MetricLogger.module.css';
import ProgressChart from './ProgressChart';

export default function MetricLogger() {
    const [logs, setLogs] = useState([]);
    const [formData, setFormData] = useState({
        date: new Date().toISOString().split('T')[0],
        weight: '',
        fatPercentage: '',
        calories: '',
        duration: '',
        notes: ''
    });

    useEffect(() => {
        const savedLogs = localStorage.getItem('metric_logs');
        if (savedLogs) {
            setLogs(JSON.parse(savedLogs));
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newLog = { ...formData, id: Date.now() };
        const updatedLogs = [newLog, ...logs];
        setLogs(updatedLogs);
        localStorage.setItem('metric_logs', JSON.stringify(updatedLogs));

        setFormData(prev => ({
            ...prev,
            weight: '',
            fatPercentage: '',
            calories: '',
            duration: '',
            notes: ''
        }));
    };

    return (
        <div className={styles.container}>
            <div className={styles.charts}>
                <ProgressChart data={logs} dataKey="weight" title="Tendencia de Peso (kg)" />
            </div>

            <form onSubmit={handleSubmit} className={`card ${styles.form}`}>
                <h3>Nuevo Registro</h3>
                <div className={styles.group}>
                    <label htmlFor="date">Fecha</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className={styles.input}
                    />
                </div>

                <div className={styles.row}>
                    <div className={styles.group}>
                        <label htmlFor="weight">Peso (kg)</label>
                        <input
                            type="number"
                            id="weight"
                            name="weight"
                            step="0.1"
                            value={formData.weight}
                            onChange={handleChange}
                            placeholder="0.0"
                            required
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.group}>
                        <label htmlFor="fatPercentage">% Grasa Corporal</label>
                        <input
                            type="number"
                            id="fatPercentage"
                            name="fatPercentage"
                            step="0.1"
                            value={formData.fatPercentage}
                            onChange={handleChange}
                            placeholder="0.0"
                            className={styles.input}
                        />
                    </div>
                </div>

                <div className={styles.group}>
                    <label htmlFor="calories">Calorías (kcal)</label>
                    <input
                        type="number"
                        id="calories"
                        name="calories"
                        value={formData.calories}
                        onChange={handleChange}
                        placeholder="0"
                        className={styles.input}
                    />
                </div>

                <div className={styles.group}>
                    <label htmlFor="duration">Tiempo de Entreno (min)</label>
                    <input
                        type="number"
                        id="duration"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        placeholder="0"
                        className={styles.input}
                    />
                </div>

                <div className={styles.group}>
                    <label htmlFor="notes">Notas / Dieta</label>
                    <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows="3"
                        className={styles.input}
                        placeholder="¿Qué has comido hoy?"
                    />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Guardar Registro
                </button>
            </form>

            <div className={styles.history}>
                <h3>Historial Reciente</h3>
                {logs.length === 0 ? (
                    <p style={{ color: '#888' }}>No hay registros todavía.</p>
                ) : (
                    logs.map(log => (
                        <div key={log.id} className={`card ${styles.logEntry}`}>
                            <div className={styles.logHeader}>
                                <span className={styles.date}>{log.date}</span>
                                <span className={styles.weight}>{log.weight} kg</span>
                            </div>
                            <div className={styles.details}>
                                {log.fatPercentage && <span>{log.fatPercentage}% Grasa</span>}
                                {log.calories && <span>{log.calories} kcal</span>}
                                {log.duration && <span>{log.duration} min</span>}
                            </div>
                            {log.notes && <p className={styles.notes}>{log.notes}</p>}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
