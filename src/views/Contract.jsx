import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useMatch } from '../hooks/useMatch';
import { Button } from '../components/Button';
import { PlayerAvatar } from '../components/PlayerAvatar';
import styles from './Contract.module.css';

export const Contract = ({ setView }) => {
    const { match, updateMatch } = useMatch();

    const handleSign = async (player) => {
        if (!match) return;

        // Trigger confetti
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: player === 'Perch' ? ['#ff00ff', '#ffffff'] : ['#00ffff', '#ffffff']
        });

        if (navigator.vibrate) navigator.vibrate(200);

        const patch = player === 'Perch' ? { signedP1: true } : { signedP2: true };
        await updateMatch(patch);
    };

    if (!match) return <div className="loading">Cargando...</div>;

    const bothSigned = match.signedP1 && match.signedP2;

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>CONTRATO VINCULANTE</h2>
            <div className={styles.terms}>
                <p><strong>Apuesta:</strong> {match.betTitle}</p>
                <p><strong>Lugar:</strong> {match.betPlace}</p>
                <p><strong>Reglas:</strong> {match.rules}</p>
            </div>

            <div className={styles.signatures}>
                <div className={styles.sigBlock}>
                    <PlayerAvatar player="Perch" size="md" glow={match.signedP1} />
                    <Button
                        onClick={() => handleSign('Perch')}
                        disabled={match.signedP1}
                        variant={match.signedP1 ? 'ghost' : 'primary'}
                        className={`${styles.signBtn} ${match.signedP1 ? styles.signed : ''}`}
                    >
                        {match.signedP1 ? 'FIRMADO ✅' : 'FIRMAR ✍️'}
                    </Button>
                </div>

                <div className={styles.sigBlock}>
                    <PlayerAvatar player="Paquete" size="md" glow={match.signedP2} />
                    <Button
                        onClick={() => handleSign('Paquete')}
                        disabled={match.signedP2}
                        variant={match.signedP2 ? 'ghost' : 'primary'}
                        className={`${styles.signBtn} ${match.signedP2 ? styles.signed : ''}`}
                    >
                        {match.signedP2 ? 'FIRMADO ✅' : 'FIRMAR ✍️'}
                    </Button>
                </div>
            </div>

            {bothSigned && (
                <div className={styles.lockedBanner}>
                    <h3>🔒 APUESTA BLOQUEADA</h3>
                    <p>YA NO HAY ESCAPATORIA</p>
                    <Button onClick={() => setView('scoreboard')}>IR AL RUEDO</Button>
                </div>
            )}
        </div>
    );
};
