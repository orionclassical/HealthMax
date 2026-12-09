require('dotenv').config(); // ← move this FIRST

const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 FitMax backend running on port ${PORT}`);
});