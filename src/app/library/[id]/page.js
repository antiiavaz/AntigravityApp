import { exercises } from '@/data/exercises';
import styles from './ExerciseDetail.module.css';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
    return exercises.map((exercise) => ({
        id: exercise.id,
    }));
}

export default async function ExerciseDetailPage({ params }) {
    const { id } = await params;
    const exercise = exercises.find(e => e.id === id);

    if (!exercise) return <div>Ejercicio no encontrado</div>;

    // Map categories to anatomy images
    const anatomyMap = {
        'Pecho': '/images/anatomy/anatomy_chest.png',
        'Pecho/Tríceps': '/images/anatomy/anatomy_chest.png',
        'Espalda': '/images/anatomy/anatomy_back.png',
        'Espalda/Piernas': '/images/anatomy/anatomy_back.png',
        'Piernas': '/images/anatomy/anatomy_legs.png',
        'Hombros': '/images/anatomy/anatomy_shoulders.png',
        'Brazos': '/images/anatomy/anatomy_arms.png',
        'Core': '/images/anatomy/anatomy_core.png'
    };

    // Default to a generic image if category doesn't match exactly (or handle sub-matches)
    let schemaImage = anatomyMap[exercise.category] || '/images/anatomy/anatomy_chest.png';

    // Simple fallback logic if exact match fails but key word exists
    if (!anatomyMap[exercise.category]) {
        if (exercise.category.includes('Piernas')) schemaImage = anatomyMap['Piernas'];
        else if (exercise.category.includes('Espalda')) schemaImage = anatomyMap['Espalda'];
        else if (exercise.category.includes('Pecho')) schemaImage = anatomyMap['Pecho'];
    }

    return (
        <main className={styles.container}>
            <Link href="/library" className={styles.backLink}>&larr; Volver a la biblioteca</Link>

            <header className={styles.header}>
                <div className={styles.titleGroup}>
                    <h1>{exercise.name}</h1>
                    <span className={styles.difficulty}>{exercise.difficulty}</span>
                </div>
                <p className={styles.description}>{exercise.description}</p>
            </header>

            <section className={`card ${styles.section}`} style={{ marginBottom: '1.5rem', background: '#262e42' }}>
                <h2 style={{ color: '#10b981', marginBottom: '0.5rem' }}>⚡ Técnica de Ejecución</h2>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>{exercise.instructions}</p>
            </section>

            <div className={styles.contentGrid}>
                <section className={`card ${styles.section}`}>
                    <h2>Análisis Técnico</h2>
                    <div className={styles.phases}>
                        <div className={styles.phase}>
                            <h3>Fase Excéntrica (Bajada)</h3>
                            <p>{exercise.phases.eccentric}</p>
                        </div>
                        <div className={styles.phase}>
                            <h3>Fase Concéntrica (Subida)</h3>
                            <p>{exercise.phases.concentric}</p>
                        </div>
                        <div className={styles.phase}>
                            <h3>Posiciones Clave</h3>
                            <ul>
                                {exercise.phases.keyPositions.map((pos, index) => (
                                    <li key={index}>{pos}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <section className={`card ${styles.section}`}>
                    <h2>Músculos Implicados</h2>
                    <div className={styles.muscleGroup}>
                        <h3>Principales</h3>
                        <div className={styles.tags}>
                            {exercise.muscles.primary.map(m => <span key={m} className={styles.tagPrimary}>{m}</span>)}
                        </div>
                    </div>
                    <div className={styles.muscleGroup}>
                        <h3>Secundarios</h3>
                        <div className={styles.tags}>
                            {exercise.muscles.secondary.map(m => <span key={m} className={styles.tagSecondary}>{m}</span>)}
                        </div>
                    </div>

                    <div className={styles.imagePlaceholder} style={{ background: 'none', border: 'none', padding: 0, marginTop: '1rem' }}>
                        <img
                            src={schemaImage}
                            alt={`Anatomía de ${exercise.category}`}
                            style={{ width: '100%', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.3)' }}
                        />
                    </div>
                </section>

                <section className={`card ${styles.section}`}>
                    <h2>Puntos Clave de Ejecución</h2>
                    <ul className={styles.checkList}>
                        {exercise.keyPoints.map((point, index) => (
                            <li key={index}>{point}</li>
                        ))}
                    </ul>
                </section>

                <section className={`card ${styles.section} ${styles.dangerZone}`}>
                    <h2 className={styles.dangerTitle}>Errores Comunes</h2>
                    <ul className={styles.errorList}>
                        {exercise.commonErrors.map((error, index) => (
                            <li key={index}>{error}</li>
                        ))}
                    </ul>
                </section>
            </div>
        </main>
    );
}
