// check.js
const { FONTS } = require('./src/constants/theme');
console.log('FONTS existe:', !!FONTS);
console.log('FONTS.h1 existe:', !!FONTS?.h1);
console.log('FONTS.h1.fontWeight:', FONTS?.h1?.fontWeight);