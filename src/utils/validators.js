// src/utils/validators.js
export const validators = {
  // Validation d'email
  email: (email) => {
    if (!email || typeof email !== 'string') return false;
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email.trim());
  },

  // Validation de mot de passe
  password: (password) => {
    if (!password || typeof password !== 'string') return false;
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return password.length >= minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecial;
  },

  // Validation de nom
  name: (name) => {
    if (!name || typeof name !== 'string') return false;
    return name.trim().length >= 2 && name.trim().length <= 50;
  },

  // Validation d'URL
  url: (url) => {
    if (!url || typeof url !== 'string') return false;
    try {
      const parsed = new URL(url);
      return ['http:', 'https:'].includes(parsed.protocol);
    } catch {
      return false;
    }
  },

  // Validation de prix
  price: (price) => {
    const num = parseFloat(price);
    return !isNaN(num) && num > 0 && num < 1000000;
  },

  // Validation de texte (anti-XSS)
  text: (text) => {
    if (!text || typeof text !== 'string') return false;
    const sanitized = text.replace(/[<>]/g, '').trim();
    return sanitized.length > 0 && sanitized.length < 500;
  },

  // Validation de téléphone
  phone: (phone) => {
    if (!phone || typeof phone !== 'string') return false;
    const regex = /^[0-9+\s-]{8,15}$/;
    return regex.test(phone.trim());
  },
};

export default validators;