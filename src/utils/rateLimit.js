// src/utils/rateLimit.js
const requests = new Map();

export const rateLimit = {
  // Vérifier si une requête est autorisée
  check: (identifier, maxRequests = 10, timeWindow = 60000) => {
    const now = Date.now();
    const userRequests = requests.get(identifier) || [];

    // Filtrer les requêtes dans la fenêtre de temps
    const recentRequests = userRequests.filter(time => now - time < timeWindow);

    if (recentRequests.length >= maxRequests) {
      return {
        allowed: false,
        message: `Trop de requêtes. Réessayez dans ${Math.ceil((timeWindow - (now - recentRequests[0])) / 1000)} secondes.`,
        remaining: 0,
        resetTime: recentRequests[0] + timeWindow,
      };
    }

    // Ajouter la requête
    recentRequests.push(now);
    requests.set(identifier, recentRequests);

    return {
      allowed: true,
      remaining: maxRequests - recentRequests.length,
      resetTime: now + timeWindow,
    };
  },

  // Nettoyer les vieilles entrées
  cleanup: () => {
    const now = Date.now();
    for (const [key, times] of requests.entries()) {
      const filtered = times.filter(time => now - time < 60000);
      if (filtered.length === 0) {
        requests.delete(key);
      } else {
        requests.set(key, filtered);
      }
    }
  },

  // Réinitialiser pour un identifiant
  reset: (identifier) => {
    requests.delete(identifier);
  },
};

// Nettoyage automatique toutes les 5 minutes
if (typeof setInterval !== 'undefined') {
  setInterval(rateLimit.cleanup, 300000);
}

export default rateLimit;