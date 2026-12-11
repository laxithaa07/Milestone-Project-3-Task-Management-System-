const router = require('express').Router();
const tasks = require('../controllers/tasks');

router.get('/summary', tasks.summary);
router.route('/').get(tasks.list).post(tasks.create);
router.route('/:taskId').get(tasks.read).patch(tasks.edit).delete(tasks.remove);

module.exports = router;
