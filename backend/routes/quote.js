const express = require('express');
const router = express.Router();
const Quote = require('../models/Quote');
const auth = require('../middleware/authMiddleware');

router.post('/', async (req, res) => {
  try {
    const newQuote = new Quote(req.body);
    const quoteItem = await newQuote.save();
    res.json(quoteItem);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const quotes = await Quote.find().populate('materialUsed').populate('processesApplied');
    res.json(quotes);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

const PDFDocument = require('pdfkit');

router.post('/pdf', async (req, res) => {
  try {
    const doc = new PDFDocument();
    const { clientName, category, width, height, grandTotal } = req.body;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename=quote.pdf');

    doc.pipe(res);

    doc.fontSize(20).text('FabricatePro Official Quote', { align: 'center' });
    doc.moveDown();
    
    doc.fontSize(14).text(`Client: ${clientName || 'Valued Partner'}`);
    doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`);
    doc.moveDown();
    
    doc.fontSize(12).text(`Category: ${category}`);
    doc.text(`Dimensions: ${width} mm (W) x ${height} mm (H)`);
    doc.text(`Area: ${((width * height) / 1000000).toFixed(3)} m2`);
    doc.moveDown();
    
    doc.fontSize(16).text(`Grand Total: $${Number(grandTotal).toFixed(2)}`);
    
    doc.end();
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
