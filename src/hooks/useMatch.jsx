import { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { api } from '../services/api';

const MatchContext = createContext(null);

export const MatchProvider = ({ children }) => {
    const [match, setMatch] = useState(null);
    const [loading, setLoading] = useState(true);
    const [syncing, setSyncing] = useState(false);
    const [error, setError] = useState(null);

    const fetchMatch = useCallback(async () => {
        setSyncing(true);
        try {
            const data = await api.getActiveMatch();
            // Only update if data changed (simple compare or just set)
            // Since it's polling, we might want to avoid re-renders if deep equal, but for now simple set is fine.
            if (data) {
                setMatch(data);
            } else {
                setMatch(null); // No active match
            }
            setError(null);
        } catch (err) {
            setError("Error de conexión");
        } finally {
            setSyncing(false);
            setLoading(false);
        }
    }, []);

    // Polling effect
    useEffect(() => {
        fetchMatch(); // Initial load
        const interval = setInterval(fetchMatch, 2500); // Poll every 2.5s
        return () => clearInterval(interval);
    }, [fetchMatch]);

    const updateMatchOptimistic = async (patch) => {
        if (!match) return;

        // Optimistic update
        const previousMatch = { ...match };
        const newMatch = { ...match, ...patch };
        setMatch(newMatch);

        try {
            await api.updateMatch(match.matchId, patch);
            // We don't necessarily need to re-fetch immediately as polling will catch up, 
            // but strictly speaking we should probably reconcile.
        } catch (err) {
            // Revert on error
            console.error("Update failed", err);
            setMatch(previousMatch);
            setError("No se pudo guardar");
        }
    };

    const createMatch = async (data) => {
        setLoading(true);
        try {
            const newMatch = await api.createMatch(data);
            setMatch(newMatch);
            return newMatch;
        } catch (err) {
            setError("Error creando partido");
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return (
        <MatchContext.Provider value={{ match, loading, syncing, error, updateMatch: updateMatchOptimistic, createMatch, refresh: fetchMatch }}>
            {children}
        </MatchContext.Provider>
    );
};

export const useMatch = () => {
    return useContext(MatchContext);
};
