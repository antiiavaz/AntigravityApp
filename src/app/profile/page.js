'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Profile.module.css';

export default function ProfilePage() {
    const [stats, setStats] = useState({
        routinesCount: 0,
        logsCount: 0,
        lastWeight: 'N/A',
        analysesCount: 5
    });

    useEffect(() => {
        const routines = JSON.parse(localStorage.getItem('routines') || '[]');
        const logs = JSON.parse(localStorage.getItem('metric_logs') || '[]');

        setStats({
            routinesCount: routines.length,
            logsCount: logs.length,
            lastWeight: logs.length > 0 ? `${logs[0].weight} kg` : 'N/A',
            analysesCount: 5
        });
    }, []);

    return (
        <main className={styles.container}>
            <header className={styles.header}>
                <div className={styles.avatar}>
                    <span>U</span>
                </div>
                <div>
                    <h1>Perfil de Usuario</h1>
                    <p className={styles.subtitle}>Miembro desde 2026</p>
                </div>
            </header>

            <div className={styles.statsGrid}>
                <div className={`card ${styles.statCard}`}>
                    <h3>Rutinas Creadas</h3>
                    <p className={styles.statValue}>{stats.routinesCount}</p>
                </div>
                <div className={`card ${styles.statCard}`}>
                    <h3>Registros Totales</h3>
                    <p className={styles.statValue}>{stats.logsCount}</p>
                </div>
                <div className={`card ${styles.statCard}`}>
                    <h3>Peso Actual</h3>
                    <p className={styles.statValue}>{stats.lastWeight}</p>
                </div>
                <div className={`card ${styles.statCard}`}>
                    <h3>Análisis Realizados</h3>
                    <p className={styles.statValue}>{stats.analysesCount}</p>
                </div>
            </div>

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2>Actividad Reciente</h2>
                    <Link href="/metrics" className={styles.link}>Ver Registros &rarr;</Link>
                </div>
                <div className={`card ${styles.activityList}`}>
                    <p>Historial de actividad próximamente...</p>
                </div>
            </section>

            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2>Análisis Guardados</h2>
                    <Link href="/analysis" className={styles.link}>Nuevo Análisis &rarr;</Link>
                </div>
                <div className={styles.analysisGrid}>
                    {/* Mock Analyses */}
                    {[1, 2, 3].map(i => (
                        <div key={i} className={`card ${styles.analysisCard}`}>
                            <div className={styles.analysisIcon}>🏋️</div>
                            <div>
                                <h4>Análisis Sentadilla #{i}</h4>
                                <p>Puntuación: 8{i}/100 • Riesgo Bajo</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
