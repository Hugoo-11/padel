const API_BASE_URL = "https://script.google.com/macros/s/AKfycbxImWgCbYE2rMjNSEEraeNkTFv1M-qBMlf5Fm72aa_N4xXwFjlp2Ki0TgMC73-FKj1x/exec";
const API_KEY = "hugo_padel_2026_SUPERKEY_9xK4mP2qZ";

export const api = {
    /**
     * Loads the current active match or returns null
     */
    async getActiveMatch() {
        try {
            const res = await fetch(`${API_BASE_URL}?action=getActiveMatch&key=${API_KEY}`);
            const data = await res.json();
            return data.match || null; // API should return { match: ... } or { match: null }
        } catch (error) {
            console.error("Error fetching active match:", error);
            return null;
        }
    },

    /**
     * Loads specific match by ID
     */
    async getMatch(matchId) {
        const res = await fetch(`${API_BASE_URL}?action=getMatch&matchId=${matchId}&key=${API_KEY}`);
        return res.json();
    },

    /**
     * Get players stats
     */
    async getPlayers() {
        const res = await fetch(`${API_BASE_URL}?action=getPlayers&key=${API_KEY}`);
        return res.json();
    },

    /**
     * Get match history
     */
    async getHistory() {
        try {
            const res = await fetch(`${API_BASE_URL}?action=getHistory&key=${API_KEY}`);
            const data = await res.json();
            // Depending on API structure, might be data.history or just data (array)
            return data.history || (Array.isArray(data) ? data : []);
        } catch (e) {
            console.warn("History fetch failed", e);
            return [];
        }
    },

    /**
     * Update match data (patch)
     */
    async updateMatch(matchId, patch) {
        const res = await fetch(API_BASE_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: "updateMatch",
                key: API_KEY,
                matchId,
                patch
            })
        });
        try {
            return await res.json();
        } catch (e) {
            return { status: "ok_assumed" };
        }
    },

    /**
     * Create a new match
     */
    async createMatch(finalMatchData) {
        const matchId = `M-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;

        // Defaults
        const match = {
            matchId,
            createdAt: new Date().toISOString(),
            player1: "Perch",
            player2: "Paquete",
            status: "active",
            betTitle: "Cena",
            betPlace: "Pendiente",
            rules: "El perdedor paga en 72h",
            signedP1: false,
            signedP2: false,
            set1P1: 0,
            set1P2: 0,
            set2P1: 0,
            set2P2: 0,
            set3P1: 0,
            set3P2: 0,
            winner: "",
            loser: "",
            punishment: "",
            updatedAt: new Date().toISOString(),
            ...finalMatchData
        };

        await fetch(API_BASE_URL, {
            method: "POST",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
                action: "createMatch",
                key: API_KEY,
                match
            })
        });

        return match;
    }
};
