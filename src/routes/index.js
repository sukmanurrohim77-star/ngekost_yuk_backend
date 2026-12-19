const { Router } = require('express');

const router = Router();
router.use(require('./health.routes'));
// Route sumber daya lain ditambahkan di sini oleh pemilik fiturnya.

module.exports = router;