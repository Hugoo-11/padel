import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Button } from '../components/Button';
import styles from './History.module.css';

export const History = ({ setView }) => {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getHistory().then(data => {
            setHistory(data);
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="loading">Cargando historial...</div>;

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>HISTORIAL DE BATALLAS</h2>

            <div className={styles.list}>
                {history.length === 0 ? (
                    <p className={styles.empty}>No hay partidos registrados aún.</p>
                ) : (
                    history.map(match => (
                        <div key={match.matchId} className={styles.matchItem} onClick={() => console.log("View match details", match.matchId)}>
                            <div className={styles.matchHeader}>
                                <span className={styles.date}>{new Date(match.finishedAt || match.createdAt).toLocaleDateString()}</span>
                                <span className={styles.winnerTag}>🏆 {match.winner}</span>
                            </div>
                            <div className={styles.matchDetails}>
                                <div className={styles.score}>{match.set1P1}-{match.set1P2} / {match.set2P1}-{match.set2P2} {match.set3P1 > 0 || match.set3P2 > 0 ? `/ ${match.set3P1}-${match.set3P2}` : ''}</div>
                                <div className={styles.punishment}>{match.punishment}</div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <Button onClick={() => setView('home')} variant="ghost">Volver</Button>
        </div>
    );
};
