import React, { useMemo } from 'react';
import { useMatch } from '../hooks/useMatch';
import { Button } from '../components/Button';
import { PlayerAvatar } from '../components/PlayerAvatar';
import styles from './Scoreboard.module.css';

export const Scoreboard = ({ setView }) => {
    const { match, updateMatch, loading } = useMatch();

    // Calculation Helper
    const setsState = useMemo(() => {
        if (!match) return { p1Sets: 0, p2Sets: 0, winner: null };

        let p1Sets = 0;
        let p2Sets = 0;

        // Helper to check set winner (Simplified 6+ games logic, could be more complex tie-break)
        const checkSet = (p1, p2) => {
            if (p1 >= 6 && p1 >= p2 + 2) return 1;
            if (p2 >= 6 && p2 >= p1 + 2) return 2;
            if (p1 === 7 && p2 === 6) return 1; // Tie break won logic (simplified)
            if (p2 === 7 && p1 === 6) return 2;
            if (p1 === 7) return 1; // Golden point 7
            if (p2 === 7) return 2;
            return 0;
        };

        const s1 = checkSet(match.set1P1, match.set1P2);
        if (s1 === 1) p1Sets++;
        else if (s1 === 2) p2Sets++;

        const s2 = checkSet(match.set2P1, match.set2P2);
        if (s2 === 1) p1Sets++;
        else if (s2 === 2) p2Sets++;

        const s3 = checkSet(match.set3P1, match.set3P2);
        if (s3 === 1) p1Sets++;
        else if (s3 === 2) p2Sets++;

        let winner = null;
        if (p1Sets === 2) winner = 'Perch';
        if (p2Sets === 2) winner = 'Paquete';

        return { p1Sets, p2Sets, winner };
    }, [match]);

    if (!match) return <div className="loading">Cargando...</div>;

    const handleScoreChange = async (setNo, player, delta) => {
        const key = `set${setNo}P${player === 'Perch' ? '1' : '2'}`;
        const currentVal = match[key];
        const newVal = currentVal + delta;
        if (newVal < 0 || newVal > 7) return; // Limit 0-7

        await updateMatch({ [key]: newVal });
    };

    const handleFinish = async () => {
        if (!setsState.winner) return;
        const loser = setsState.winner === 'Perch' ? 'Paquete' : 'Perch';

        // Optimistic local update, then API
        await updateMatch({
            winner: setsState.winner,
            loser: loser,
            status: 'finished'
        });
        // Navigate to post match
        setView('post-match');
    };

    const renderSetColumn = (setNo) => {
        // Only show Set 3 if needed (1-1 in sets) or if games already started there
        const showSet3 = setNo === 3 ? (setsState.p1Sets === 1 && setsState.p2Sets === 1) || (match.set3P1 > 0 || match.set3P2 > 0) : true;

        if (!showSet3) return null;

        return (
            <div className={styles.setColumn}>
                <div className={styles.setHeader}>Set {setNo}</div>

                {/* Perch Score */}
                <div className={styles.scoreControl}>
                    <Button className={styles.btnSmall} onClick={() => handleScoreChange(setNo, 'Perch', 1)}>+</Button>
                    <span className={styles.scoreNumber}>{match[`set${setNo}P1`]}</span>
                    <Button className={styles.btnSmall} onClick={() => handleScoreChange(setNo, 'Perch', -1)}>-</Button>
                </div>

                {/* Paquete Score */}
                <div className={styles.scoreControl}>
                    <Button className={styles.btnSmall} onClick={() => handleScoreChange(setNo, 'Paquete', 1)}>+</Button>
                    <span className={styles.scoreNumber}>{match[`set${setNo}P2`]}</span>
                    <Button className={styles.btnSmall} onClick={() => handleScoreChange(setNo, 'Paquete', -1)}>-</Button>
                </div>
            </div>
        );
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.playerInfo}>
                    <PlayerAvatar player="Perch" size="md" />
                    <div className={styles.setsCount}>{setsState.p1Sets} Sets</div>
                </div>
                <div className={styles.vs}>VS</div>
                <div className={styles.playerInfo}>
                    <PlayerAvatar player="Paquete" size="md" />
                    <div className={styles.setsCount}>{setsState.p2Sets} Sets</div>
                </div>
            </div>

            <div className={styles.setsGrid}>
                {renderSetColumn(1)}
                {renderSetColumn(2)}
                {renderSetColumn(3)}
            </div>

            {setsState.winner && (
                <div className={styles.finishContainer}>
                    <div className={styles.winnerBanner}>
                        ¡{setsState.winner} GANA!
                    </div>
                    <Button
                        variant="primary"
                        className={styles.finishBtn}
                        onClick={handleFinish}
                    >
                        FINALIZAR PARTIDO 🏁
                    </Button>
                </div>
            )}
        </div>
    );
};
