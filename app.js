const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('CI/CD with ArgoCD 🚀');
});

app.listen(3000);
