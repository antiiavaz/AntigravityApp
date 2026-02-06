'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { exercises } from '@/data/exercises';
import styles from '../Routines.module.css';

export default function CreateRoutinePage() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [frequency, setFrequency] = useState('');
    const [selectedExercises, setSelectedExercises] = useState([]);

    const addExercise = (exerciseId) => {
        const ex = exercises.find(e => e.id === exerciseId);
        if (ex) {
            setSelectedExercises([...selectedExercises, {
                ...ex,
                sets: 3,
                reps: 10,
                rest: 60,
                uid: Date.now()
            }]);
        }
    };

    const removeExercise = (uid) => {
        setSelectedExercises(selectedExercises.filter(e => e.uid !== uid));
    };

    const updateExercise = (uid, field, value) => {
        setSelectedExercises(selectedExercises.map(e =>
            e.uid === uid ? { ...e, [field]: value } : e
        ));
    };

    const saveRoutine = () => {
        if (!name || selectedExercises.length === 0) return;

        const newRoutine = {
            id: Date.now(),
            name,
            frequency,
            exercises: selectedExercises,
            createdAt: new Date().toISOString()
        };

        const existing = JSON.parse(localStorage.getItem('routines') || '[]');
        localStorage.setItem('routines', JSON.stringify([...existing, newRoutine]));
        router.push('/routines');
    };

    return (
        <main className={styles.container}>
            <h1 className={styles.pageTitle}>Crear Nueva Rutina</h1>

            <div className={styles.creatorLayout}>
                <section className={`card ${styles.builder}`}>
                    <div className={styles.formGroup}>
                        <label>Nombre de la Rutina</label>
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="Ej: Día de Empuje A"
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label>Frecuencia (Días/Semana)</label>
                        <input
                            type="text"
                            value={frequency}
                            onChange={e => setFrequency(e.target.value)}
                            placeholder="Ej: 3"
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.exerciseListBuilder}>
                        <h3>Ejercicios Seleccionados</h3>
                        {selectedExercises.map((ex, idx) => (
                            <div key={ex.uid} className={styles.exerciseRow}>
                                <span className={styles.exName}>{idx + 1}. {ex.name}</span>
                                <div className={styles.exInputs}>
                                    <label>Series <input type="number" value={ex.sets} onChange={e => updateExercise(ex.uid, 'sets', e.target.value)} className={styles.paramInput} /></label>
                                    <label>Reps <input type="number" value={ex.reps} onChange={e => updateExercise(ex.uid, 'reps', e.target.value)} className={styles.paramInput} /></label>
                                    <label>Descanso (s) <input type="number" value={ex.rest} onChange={e => updateExercise(ex.uid, 'rest', e.target.value)} className={styles.paramInput} /></label>
                                </div>
                                <button onClick={() => removeExercise(ex.uid)} className={styles.removeBtn}>&times;</button>
                            </div>
                        ))}
                        {selectedExercises.length === 0 && <p className={styles.hint}>Aún no has añadido ejercicios.</p>}
                    </div>

                    <button onClick={saveRoutine} className="btn btn-primary" disabled={!name || selectedExercises.length === 0}>
                        Guardar Rutina
                    </button>
                </section>

                <aside className={`card ${styles.picker}`}>
                    <h3>Añadir Ejercicio</h3>
                    <div className={styles.pickerList}>
                        {exercises.map(ex => (
                            <button key={ex.id} onClick={() => addExercise(ex.id)} className={styles.pickerItem}>
                                <span>{ex.name}</span>
                                <span className={styles.plus}>+</span>
                            </button>
                        ))}
                    </div>
                </aside>
            </div>
        </main>
    );
}
