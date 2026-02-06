'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Routines.module.css';

export default function RoutinesPage() {
    const [routines, setRoutines] = useState([]);

    useEffect(() => {
        const saved = localStorage.getItem('routines');
        if (saved) {
            setRoutines(JSON.parse(saved));
        }
    }, []);

    const handleDelete = (id) => {
        const updated = routines.filter(r => r.id !== id);
        setRoutines(updated);
        localStorage.setItem('routines', JSON.stringify(updated));
    };

    return (
        <main className={styles.container}>
            <header className={styles.header}>
                <h1>Mis Rutinas</h1>
                <Link href="/routines/create" className="btn btn-primary">
                    + Nueva Rutina
                </Link>
            </header>

            {routines.length === 0 ? (
                <div className={styles.empty}>
                    <p>No tienes rutinas guardadas. ¡Crea tu primer entrenamiento!</p>
                </div>
            ) : (
                <div className={styles.grid}>
                    {routines.map(routine => (
                        <div key={routine.id} className={`card ${styles.card}`}>
                            <div className={styles.cardHeader}>
                                <h2>{routine.name}</h2>
                                <button onClick={() => handleDelete(routine.id)} className={styles.deleteBtn}>
                                    &times;
                                </button>
                            </div>
                            <p className={styles.meta}>{routine.frequency} días/semana</p>
                            <ul className={styles.exerciseList}>
                                {routine.exercises.slice(0, 3).map((ex, i) => (
                                    <li key={i}>{ex.sets}x {ex.name}</li>
                                ))}
                                {routine.exercises.length > 3 && <li>...y {routine.exercises.length - 3} más</li>}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}
