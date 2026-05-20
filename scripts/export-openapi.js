const fs = require('fs');
const path = require('path');
const swaggerSpec = require('../docs/swagger');

const outputPath = path.join(__dirname, '..', 'docs', 'openapi.json');
fs.writeFileSync(outputPath, JSON.stringify(swaggerSpec, null, 2), 'utf8');
console.log(`OpenAPI JSON exported to ${outputPath}`);
