'use client';

import { useState } from 'react';
import styles from './Analysis.module.css';

export default function AnalysisPage() {
    const [file, setFile] = useState(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState(null);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(URL.createObjectURL(e.target.files[0]));
            setResult(null);
        }
    };

    const handleAnalyze = () => {
        if (!file) return;
        setAnalyzing(true);

        // Simulate AI Processing
        setTimeout(() => {
            setAnalyzing(false);
            setResult({
                exercise: "Sentadilla (Detectada)",
                score: "85/100",
                angles: {
                    knee: "115° (Buena Profundidad)",
                    hip: "95°",
                    back: "45° (Ligeramente Inclinado)"
                },
                feedback: [
                    "Buena profundidad, el pliegue de la cadera rompe el paralelo.",
                    "El pecho se inclina un poco hacia adelante, intenta mantenerlo más erguido.",
                    "Las rodillas siguen una buena trayectoria sobre los pies."
                ],
                risk: "Bajo"
            });
        }, 2500);
    };

    return (
        <main className={styles.container}>
            <header className={styles.header}>
                <h1>Análisis Técnico con IA</h1>
                <p>Sube un video o imagen para evaluar tu técnica.</p>
            </header>

            <div className={styles.content}>
                <div className={`card ${styles.uploadCard}`}>
                    <div className={styles.dropZone}>
                        {file ? (
                            <div className={styles.preview}>
                                <img src={file} alt="Vista previa" className={styles.previewImage} />
                                <button onClick={() => { setFile(null); setResult(null); }} className={styles.clearBtn}>Quitar</button>
                            </div>
                        ) : (
                            <label className={styles.uploadLabel}>
                                <input type="file" accept="image/*,video/*" onChange={handleFileChange} hidden />
                                <span className={styles.uploadIcon}>⬆️</span>
                                <span>Haz clic para subir o arrastra un archivo</span>
                                <span className={styles.uploadHint}>Formatos: JPG, PNG, MP4</span>
                            </label>
                        )}
                    </div>

                    <button
                        className="btn btn-primary"
                        disabled={!file || analyzing || result}
                        onClick={handleAnalyze}
                        style={{ width: '100%', marginTop: '1rem' }}
                    >
                        {analyzing ? 'Analizando...' : 'Analizar Técnica'}
                    </button>
                </div>

                {analyzing && (
                    <div className={styles.loader}>
                        <div className={styles.spinner}></div>
                        <p>Extrayendo esqueleto...</p>
                        <p>Calculando ángulos articulares...</p>
                    </div>
                )}

                {result && (
                    <div className={`card ${styles.resultCard}`}>
                        <div className={styles.resultHeader}>
                            <h2 className={styles.scoreTitle}>Puntuación Técnica</h2>
                            <div className={styles.scoreBadge}>{result.score}</div>
                        </div>

                        <div className={styles.grid}>
                            <div className={styles.metricEntry}>
                                <h3>Ángulos Articulares</h3>
                                <ul>
                                    {Object.entries(result.angles).map(([joint, angle]) => (
                                        <li key={joint}>
                                            <span className={styles.label}>{joint === 'knee' ? 'Rodilla' : joint === 'hip' ? 'Cadera' : 'Espalda'}</span>
                                            <span className={styles.value}>{angle}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className={styles.metricEntry}>
                                <h3>Evaluación de Riesgo</h3>
                                <div className={`${styles.riskBadge} ${result.risk === 'Bajo' ? styles.riskLow : styles.riskHigh}`}>
                                    Riesgo {result.risk}
                                </div>
                            </div>
                        </div>

                        <div className={styles.feedbackSection}>
                            <h3>Correcciones de la IA</h3>
                            <ul>
                                {result.feedback.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}
