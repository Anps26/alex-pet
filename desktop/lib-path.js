// The engine: next to us in a packaged app, in ../mandiri in the repo.
const fs = require('fs')
const path = require('path')

const LIB = [path.join(__dirname, 'lib'), path.join(__dirname, '..', 'mandiri', 'lib')].find(d => fs.existsSync(path.join(d, 'alex.js')))
if (!LIB) throw new Error('Alex engine not found: expected ../mandiri/lib')
module.exports = { LIB }
