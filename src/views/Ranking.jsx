import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Button } from '../components/Button';
import { PlayerAvatar } from '../components/PlayerAvatar';
import styles from './Ranking.module.css';

export const Ranking = ({ setView }) => {
    const [players, setPlayers] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.getPlayers().then(data => {
            setPlayers(data); // Expecting { Perch: { wins, losses, streak }, Paquete: ... }
            setLoading(false);
        });
    }, []);

    if (loading) return <div className="loading">Cargando ranking...</div>;

    // Mock data if API fails or returns empty, for visual check
    const stats = players || {
        Perch: { wins: 0, losses: 0, streak: 0 },
        Paquete: { wins: 0, losses: 0, streak: 0 }
    };

    const renderPlayerCard = (name, data) => (
        <div className={`${styles.card} ${data.isLeader ? styles.leader : ''}`}>
            <div className={styles.avatarSection}>
                {data.wins >= stats[name === 'Perch' ? 'Paquete' : 'Perch'].wins && <div className={styles.crown}>👑</div>}
                <PlayerAvatar player={name} size="lg" />
                <div className={styles.name}>{name}</div>
            </div>
            <div className={styles.statsGrid}>
                <div className={styles.stat}>
                    <span className={styles.label}>WINS</span>
                    <span className={styles.value}>{data.wins}</span>
                </div>
                <div className={styles.stat}>
                    <span className={styles.label}>LOSSES</span>
                    <span className={styles.value}>{data.losses}</span>
                </div>
                <div className={styles.stat}>
                    <span className={styles.label}>STREAK</span>
                    <span className={`${styles.value} ${data.streak > 0 ? styles.hot : styles.cold}`}>
                        {data.streak > 0 ? `🔥 +${data.streak}` : `❄️ ${data.streak}`}
                    </span>
                </div>
            </div>
        </div>
    );

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>HALL OF FAME</h2>

            <div className={styles.rankings}>
                {renderPlayerCard('Perch', stats.Perch || { wins: 0, losses: 0, streak: 0 })}
                {renderPlayerCard('Paquete', stats.Paquete || { wins: 0, losses: 0, streak: 0 })}
            </div>

            <Button onClick={() => setView('home')} variant="ghost">Volver</Button>
        </div>
    );
};
