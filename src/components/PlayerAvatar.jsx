import React from 'react';
import styles from './PlayerAvatar.module.css';
import perchImg from '../assets/perch.jpg';
import paqueteImg from '../assets/paquete.jpg';

const IMAGES = {
    Perch: perchImg,
    Paquete: paqueteImg
};

export const PlayerAvatar = ({ player, size = 'md', glow = true, winner = false }) => {
    const imgSrc = IMAGES[player] || null;
    const isPerch = player === 'Perch';

    return (
        <div className={`${styles.avatarContainer} ${styles[size]} ${glow ? styles.glow : ''} ${winner ? styles.winner : ''} ${isPerch ? styles.perch : styles.paquete}`}>
            <img src={imgSrc} alt={player} className={styles.img} />
            {winner && <span className={styles.crown}>👑</span>}
        </div>
    );
};
