'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import styles from './page.module.css';

export default function Home() {
  const [stats, setStats] = useState({
    calories: 0,
    weight: 0,
    activeMinutes: 0,
    streak: 0,
    caloriesTrend: 0,
    weightTrend: 0
  });

  useEffect(() => {
    // Fetch logs from localStorage
    const savedLogs = JSON.parse(localStorage.getItem('metric_logs') || '[]');

    if (savedLogs.length === 0) return;

    // Filter today's logs
    const today = new Date().toISOString().split('T')[0];
    const todaysLogs = savedLogs.filter(log => log.date === today);

    // Calculate daily totals
    const todayCalories = todaysLogs.reduce((acc, log) => acc + (parseInt(log.calories) || 0), 0);
    const todayMinutes = todaysLogs.reduce((acc, log) => acc + (parseInt(log.duration) || 0), 0);

    // Get latest weight (sort by date descending)
    const sortedLogs = [...savedLogs].sort((a, b) => new Date(b.date) - new Date(a.date));
    const currentWeight = sortedLogs.find(log => log.weight)?.weight || 0;

    // Calculate Streak (Consecutive days)
    // Create a Set of unique dates
    const uniqueDates = new Set(savedLogs.map(log => log.date));
    let streak = 0;
    let checkDate = new Date();

    while (true) {
      const dateString = checkDate.toISOString().split('T')[0];
      if (uniqueDates.has(dateString)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        // If today has no log, check yesterday before breaking streak (allow gap if day not over)
        if (streak === 0 && dateString === today) {
          checkDate.setDate(checkDate.getDate() - 1);
          continue;
        }
        break;
      }
    }

    setStats({
      calories: todayCalories,
      weight: currentWeight,
      activeMinutes: todayMinutes,
      streak: streak,
      caloriesTrend: 12, // Still mocked for simplicity or requires yesterday's data
      weightTrend: -0.5 // Still mocked
    });

  }, []);

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Hola, <span className={styles.highlight}>Atleta</span> 👋</h1>
        <p className={styles.subtitle}>Bienvenido a tu panel de control.</p>
      </header>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <h3>Calorías (Hoy)</h3>
          <div className={styles.statValue}>{stats.calories} <span className={styles.unit}>kcal</span></div>
          <span className={styles.statTrend}>🔥 Hoy</span>
        </div>
        <div className={styles.statCard}>
          <h3>Peso Actual</h3>
          <div className={styles.statValue}>{stats.weight || '--'} <span className={styles.unit}>kg</span></div>
          <span className={styles.statTrend}>⚖️ Último registro</span>
        </div>
        <div className={styles.statCard}>
          <h3>Tiempo Activo</h3>
          <div className={styles.statValue}>{stats.activeMinutes} <span className={styles.unit}>min</span></div>
          <span className={styles.statTrend}>⚡ Hoy</span>
        </div>
        <div className={styles.statCard}>
          <h3>Racha</h3>
          <div className={styles.statValue}>{stats.streak} <span className={styles.unit}>Días</span></div>
          <span className={styles.statTrend}>📈 ¡Sigue así!</span>
        </div>
      </div>

      <h2 className={styles.sectionTitle}>Accesos Rápidos</h2>
      <div className={styles.grid}>
        <Link href="/metrics" className={`card ${styles.card}`}>
          <div className={styles.cardIcon}>📝</div>
          <div>
            <h2>Registrar Actividad</h2>
            <p>Anota tus series, peso y dieta diaria.</p>
          </div>
        </Link>

        <Link href="/analysis" className={`card ${styles.card}`}>
          <div className={styles.cardIcon}>🧠</div>
          <div>
            <h2>Análisis Técnico IA</h2>
            <p>Sube un video para corregir tu técnica.</p>
          </div>
        </Link>

        <Link href="/routines" className={`card ${styles.card}`}>
          <div className={styles.cardIcon}>💪</div>
          <div>
            <h2>Mis Rutinas</h2>
            <p>Gestiona y crea nuevos entrenamientos.</p>
          </div>
        </Link>

        <Link href="/library" className={`card ${styles.card}`}>
          <div className={styles.cardIcon}>📚</div>
          <div>
            <h2>Biblioteca</h2>
            <p>Consulta la técnica correcta de ejercicios.</p>
          </div>
        </Link>
      </div>
    </main>
  );
}
