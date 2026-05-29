const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
  });
});

app.post('/echo', (req, res) => {
  res.json({
    received: req.body,
  });
});

app.post('/contact', (req, res) => {
  const { name, organisation, phone, queryType, message } = req.body;
  console.log('[Contact Form]', {
    name,
    organisation,
    phone,
    queryType,
    message,
    timestamp: new Date().toISOString(),
  });
  res.json({ ok: true });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`RRassociates website listening on port ${port}`);
});
