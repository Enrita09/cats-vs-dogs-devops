const express = require('express');
const { MongoClient } = require('mongodb');
const client = require('prom-client');

const app = express();
app.use(express.json());

const register = new client.Registry();
client.collectDefaultMetrics({ register });

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>Cats vs Dogs</title></head>
      <body style="font-family:Arial;text-align:center">
        <h1>Welcome to Cats vs Dogs!</h1>
        <h2>Choose your favourite animal</h2>
        <h1>🐱 CAT VS DOG 🐶</h1>
        <p>Version: ${process.env.APP_VERSION || 'v1'}</p>
        <p>Kubernetes Deployment Successful!</p>
      </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.get('/about', (req, res) => {
  res.json({
    application: 'Cats vs Dogs',
    technology: 'Node.js and Express',
    purpose: 'DevOps Practical'
  });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.get('/api/visits', async (req, res) => {
  const mongo = new MongoClient(
    process.env.MONGO_URL || 'mongodb://localhost:27017'
  );

  try {
    await mongo.connect();
    const db = mongo.db('catsdogs');

    const result = await db.collection('visits').insertOne({
      visitedAt: new Date()
    });

    res.json({
      message: 'Visit saved',
      id: result.insertedId
    });
  } catch (error) {
    res.status(503).json({
      error: 'Database unavailable'
    });
  } finally {
    await mongo.close().catch(() => {});
  }
});

app.get('/about', (req, res) => {
  res.json({
    application: 'Cats vs Dogs',
    technology: 'Node.js and Express',
    purpose: 'DevOps Practical'
  });
});


module.exports = app;

if (require.main === module) {
  const port = process.env.PORT || 3000;

  app.listen(port, '0.0.0.0', () => {
    console.log(`Cats vs Dogs running on port ${port}`);
  });
}
