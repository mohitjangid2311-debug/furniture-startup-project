const express = require('express');
const router = express.Router();
const Process = require('../models/Process');
const auth = require('../middleware/authMiddleware');

router.get('/', async (req, res) => {
  try {
    const processes = await Process.find();
    res.json(processes);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.post('/', auth, async (req, res) => {
  try {
    const newProcess = new Process(req.body);
    const processItem = await newProcess.save();
    res.json(processItem);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const processItem = await Process.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(processItem);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    await Process.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Process removed' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
