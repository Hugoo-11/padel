import React, { useState, useEffect } from 'react';
import { useMatch } from '../hooks/useMatch';
import { Button } from '../components/Button';
import { PlayerAvatar } from '../components/PlayerAvatar';
import styles from './PostMatch.module.css';

const PUNISHMENTS = [
    "Cena (paga TODO) 🍔",
    "Kebab + bebida 🥙",
    "Pagar bolas del próximo día 🎾",
    "Story de derrota 24h 📸",
    "Llevar la mochila del otro 🎒"
];

export const PostMatch = ({ setView }) => {
    const { match, updateMatch } = useMatch();
    const [punishment, setPunishment] = useState(null);
    const [spinning, setSpinning] = useState(false);

    useEffect(() => {
        if (match?.punishment) {
            setPunishment(match.punishment);
        }
    }, [match]);

    const spinRoulette = () => {
        setSpinning(true);
        let counter = 0;
        const interval = setInterval(() => {
            const random = PUNISHMENTS[Math.floor(Math.random() * PUNISHMENTS.length)];
            setPunishment(random);
            counter++;
            if (counter > 20) {
                clearInterval(interval);
                finalizeSpin(random);
            }
        }, 100);
    };

    const finalizeSpin = async (result) => {
        setSpinning(false);
        // Play sound if possible.
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
        await updateMatch({ punishment: result });
    };

    if (!match || match.status !== 'finished') return <div className="loading">No hay partido finalizado reciente.</div>;

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>DEUDA ACTIVADA 💸</h1>

            <div className={styles.loserSection}>
                <div className={styles.wantedPoster}>
                    <span className={styles.wantedText}>WANTED / LOSER</span>
                    <PlayerAvatar player={match.loser} size="xl" glow={false} />
                    <div className={styles.loserName}>{match.loser}</div>
                </div>
            </div>

            <p className={styles.message}>El perdedor paga en 72h.</p>

            <div className={styles.rouletteSection}>
                {punishment ? (
                    <div className={`${styles.result} ${spinning ? styles.blur : ''}`}>
                        {punishment}
                    </div>
                ) : (
                    <div className={styles.placeholder}>???</div>
                )}

                <Button
                    onClick={spinRoulette}
                    disabled={spinning || (match.punishment && !spinning)}
                    className={styles.spinBtn}
                    variant="primary"
                >
                    {spinning ? 'GIRANDO... 🎡' : match.punishment ? 'CASTIGO ASIGNADO ✅' : 'GIRAR RULETA 🎡'}
                </Button>
            </div>

            <Button onClick={() => setView('home')} variant="ghost">Volver al Inicio</Button>
        </div>
    );
};
