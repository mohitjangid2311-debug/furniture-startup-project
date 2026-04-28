const express = require('express');
const router = express.Router();
const Material = require('../models/Material');
const auth = require('../middleware/authMiddleware');

// Get all materials
router.get('/', async (req, res) => {
  try {
    const materials = await Material.find();
    res.json(materials);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Create material
router.post('/', auth, async (req, res) => {
  try {
    const newMaterial = new Material(req.body);
    const material = await newMaterial.save();
    res.json(material);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Update material
router.put('/:id', auth, async (req, res) => {
  try {
    const material = await Material.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(material);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Delete material
router.delete('/:id', auth, async (req, res) => {
  try {
    await Material.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Material removed' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
