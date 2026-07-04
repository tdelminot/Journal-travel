// src/utils/sanitize.js
export const sanitize = {
  // Nettoyer une chaîne (anti-XSS)
  string: (input) => {
    if (!input || typeof input !== 'string') return '';
    return input
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;')
      .replace(/`/g, '&#96;')
      .trim();
  },

  // Nettoyer un objet
  object: (obj) => {
    if (!obj || typeof obj !== 'object') return {};
    const sanitized = {};
    for (const [key, value] of Object.entries(obj)) {
      if (typeof value === 'string') {
        sanitized[key] = sanitize.string(value);
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = sanitize.object(value);
      } else {
        sanitized[key] = value;
      }
    }
    return sanitized;
  },

  // Nettoyer une destination
  destination: (dest) => {
    if (!dest || typeof dest !== 'object') return null;
    const allowedFields = ['id', 'name', 'image', 'price', 'duration', 'description', 'highlights', 'rating'];
    const sanitized = {};
    for (const field of allowedFields) {
      if (dest[field] !== undefined && dest[field] !== null) {
        if (typeof dest[field] === 'string') {
          sanitized[field] = sanitize.string(dest[field]);
        } else if (Array.isArray(dest[field])) {
          sanitized[field] = dest[field].map(item => 
            typeof item === 'string' ? sanitize.string(item) : item
          );
        } else {
          sanitized[field] = dest[field];
        }
      }
    }
    return sanitized;
  },

  // Vérifier une URL
  url: (url) => {
    if (!url || typeof url !== 'string') return '';
    try {
      const parsed = new URL(url);
      if (!['http:', 'https:'].includes(parsed.protocol)) return '';
      return parsed.toString();
    } catch {
      return '';
    }
  },
};

export default sanitize;