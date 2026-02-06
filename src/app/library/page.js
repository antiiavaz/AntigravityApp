import Link from 'next/link';
import { exercises } from '@/data/exercises';
import styles from './Library.module.css';

export const metadata = {
    title: 'Biblioteca de Ejercicios | FitTrack',
};

export default function LibraryPage() {
    return (
        <main className={styles.container}>
            <header className={styles.header}>
                <h1>Biblioteca de Ejercicios</h1>
                <p>Guías técnicas para un entrenamiento seguro y efectivo.</p>
            </header>

            <div className={styles.grid}>
                {exercises.map(exercise => (
                    <Link href={`/library/${exercise.id}`} key={exercise.id} className={`card ${styles.card}`}>
                        <div className={styles.cardHeader}>
                            <h3>{exercise.name}</h3>
                            <span className={styles.difficulty}>{exercise.difficulty}</span>
                        </div>
                        <p className={styles.description}>{exercise.description}</p>
                        <div style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#10b981' }}>
                            ⚡ Ver técnica paso a paso &rarr;
                        </div>
                        <div className={styles.tags}>
                            {exercise.muscles.primary.map(muscle => (
                                <span key={muscle} className={styles.tag}>{muscle}</span>
                            ))}
                        </div>
                    </Link>
                ))}
            </div>
        </main>
    );
}
