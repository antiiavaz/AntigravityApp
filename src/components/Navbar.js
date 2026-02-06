'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

export default function Navbar() {
    const pathname = usePathname();

    const isActive = (path) => pathname === path;

    return (
        <nav className={styles.navbar}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    ProGrade <span className={styles.highlight}>Aldrin</span>
                </Link>

                <ul className={styles.navLinks}>
                    <li>
                        <Link href="/metrics" className={isActive('/metrics') ? styles.active : ''}>Metrics</Link>
                    </li>
                    <li>
                        <Link href="/library" className={isActive('/library') ? styles.active : ''}>Library</Link>
                    </li>
                    <li>
                        <Link href="/routines" className={isActive('/routines') ? styles.active : ''}>Routines</Link>
                    </li>
                    <li>
                        <Link href="/analysis" className={isActive('/analysis') ? styles.active : ''}>Analysis</Link>
                    </li>
                    <li>
                        <Link href="/profile" className={isActive('/profile') ? styles.active : ''}>Profile</Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
