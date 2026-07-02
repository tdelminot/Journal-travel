// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');

// L'option `__dirname` pointe vers le dossier de votre projet.
const config = getDefaultConfig(__dirname);

// Vous pouvez ajouter des personnalisations ici, par exemple :
// config.resolver.assetExts.push('db');
// config.resolver.sourceExts.push('svg');

module.exports = config;