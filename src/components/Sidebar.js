'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Sidebar.module.css';

export default function Sidebar() {
    const pathname = usePathname();

    const isActive = (path) => pathname === path;

    return (
        <aside className={styles.sidebar}>
            <div className={styles.logoContainer}>
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoIcon}>🟣</span>
                    FitTrack
                </Link>
            </div>

            <nav className={styles.nav}>
                <p className={styles.menuLabel}>MENÚ PRINCIPAL</p>
                <ul className={styles.navList}>
                    <li>
                        <Link href="/" className={`${styles.navLink} ${isActive('/') ? styles.active : ''}`}>
                            <span className={styles.icon}>📊</span>
                            Dashboard
                        </Link>
                    </li>
                    <li>
                        <Link href="/metrics" className={`${styles.navLink} ${isActive('/metrics') ? styles.active : ''}`}>
                            <span className={styles.icon}>📝</span>
                            Registro
                        </Link>
                    </li>
                    <li>
                        <Link href="/library" className={`${styles.navLink} ${isActive('/library') ? styles.active : ''}`}>
                            <span className={styles.icon}>📚</span>
                            Biblioteca
                        </Link>
                    </li>
                    <li>
                        <Link href="/routines" className={`${styles.navLink} ${isActive('/routines') ? styles.active : ''}`}>
                            <span className={styles.icon}>💪</span>
                            Rutinas
                        </Link>
                    </li>
                    <li>
                        <Link href="/analysis" className={`${styles.navLink} ${isActive('/analysis') ? styles.active : ''}`}>
                            <span className={styles.icon}>🧠</span>
                            Análisis IA
                        </Link>
                    </li>
                </ul>

                <p className={styles.menuLabel}>USUARIO</p>
                <ul className={styles.navList}>
                    <li>
                        <Link href="/profile" className={`${styles.navLink} ${isActive('/profile') ? styles.active : ''}`}>
                            <span className={styles.icon}>👤</span>
                            Perfil
                        </Link>
                    </li>
                </ul>
            </nav>

            <div className={styles.user}>
                <div className={styles.avatar}>U</div>
                <div className={styles.userInfo}>
                    <p className={styles.userName}>Usuario</p>
                    <p className={styles.userRole}>Nivel Básico</p>
                </div>
            </div>
        </aside>
    );
}
