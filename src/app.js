const express = require('express');
const env = require('./config/env');
const routes = require('./routes');
const { notFound, errorHandler } = require('./middleware/error');

const app = express();

app.use(express.json());
// SK5: middleware verifikasi token dipasang di sini, setelah /health.
app.use(routes);
app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  app.listen(env.port, () => console.log(`Server berjalan di http://localhost:${env.port}`));
}

module.exports = app;