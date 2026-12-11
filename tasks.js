const Task = require('../models/Task');

exports.create = async (req, res, next) => {
  try {
    const created = await Task.create(req.body);
    res.status(201).json({ success: true, message: 'Task created', task: created });
  } catch (error) { next(error); }
};

exports.list = async (req, res, next) => {
  try {
    const { status, priority, q, sort = 'createdAt' } = req.query;
    const conditions = {};
    if (status) conditions.status = status;
    if (priority) conditions.priority = priority;
    if (q) conditions.title = { $regex: q, $options: 'i' };

    const allowedSort = ['createdAt', '-createdAt', 'dueDate', '-dueDate', 'title', '-title'];
    const sortBy = allowedSort.includes(sort) ? sort : '-createdAt';
    const results = await Task.find(conditions).sort(sortBy);
    res.status(200).json({ success: true, total: results.length, tasks: results });
  } catch (error) { next(error); }
};

exports.read = async (req, res, next) => {
  try {
    const result = await Task.findById(req.params.taskId);
    if (!result) return res.status(404).json({ success: false, message: 'Task does not exist' });
    res.json({ success: true, task: result });
  } catch (error) { next(error); }
};

exports.edit = async (req, res, next) => {
  try {
    const updated = await Task.findByIdAndUpdate(
      req.params.taskId, req.body, { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ success: false, message: 'Task does not exist' });
    res.json({ success: true, message: 'Task updated', task: updated });
  } catch (error) { next(error); }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await Task.findByIdAndDelete(req.params.taskId);
    if (!deleted) return res.status(404).json({ success: false, message: 'Task does not exist' });
    res.json({ success: true, message: 'Task removed' });
  } catch (error) { next(error); }
};

exports.summary = async (req, res, next) => {
  try {
    const result = await Task.aggregate([
      { $group: { _id: '$status', total: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    res.json({ success: true, summary: result });
  } catch (error) { next(error); }
};
