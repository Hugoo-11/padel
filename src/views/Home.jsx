import React, { useState } from 'react';
import { useMatch } from '../hooks/useMatch';
import { Button } from '../components/Button';
import { PlayerAvatar } from '../components/PlayerAvatar';
import styles from './Home.module.css';

export const Home = ({ setView }) => {
    const { match, createMatch, loading } = useMatch();

    const handleCreate = async () => {
        // Randomize who is Player 1/2 visually? No, fixed per prompt.
        // Just create default match.
        await createMatch({});
    };

    if (loading) return <div className="loading">Cargando...</div>;

    return (
        <div className={styles.container}>
            {match && match.status === 'active' ? (
                <div className={styles.activeCard}>
                    <h2 className={styles.title}>Partido en Curso</h2>
                    <div className={styles.scoreSummary}>
                        <div className={styles.playerScore}>
                            <span className={styles.name}>{match.player1}</span>
                            <span className={styles.sets}>{match.set1P1 + match.set2P1 + match.set3P1 > match.set1P2 + match.set2P2 + match.set3P2 ? 'Leading' : ''}</span>
                            {/* Proper set calc needed, but simplified for home */}
                        </div>
                        <div className={styles.vs}>VS</div>
                        <div className={styles.playerScore}>
                            <span className={styles.name}>{match.player2}</span>
                        </div>
                    </div>

                    <div className={styles.actions}>
                        <Button onClick={() => setView('scoreboard')} variant="primary" className={styles.actionBtn}>
                            Ir a Marcador 🎾
                        </Button>
                        <Button onClick={() => setView('contract')} variant="secondary" className={styles.actionBtn}>
                            Contrato {match.signedP1 && match.signedP2 ? '🔒' : '✍️'}
                        </Button>
                    </div>

                    <div className={styles.badges}>
                        <span className={match.signedP1 ? styles.signed : styles.pending}>
                            Perch {match.signedP1 ? '✅' : '⏳'}
                        </span>
                        <span className={match.signedP2 ? styles.signed : styles.pending}>
                            Paquete {match.signedP2 ? '✅' : '⏳'}
                        </span>
                    </div>
                </div>
            ) : (
                <div className={styles.emptyState}>
                    <div className={styles.logoGlitch}>PDL</div>
                    <p>No hay partido activo.</p>
                    <Button onClick={handleCreate} className={styles.createBtn} variant="primary">
                        Crear Partido Nuevo 🔥
                    </Button>
                </div>
            )}
        </div>
    );
};
