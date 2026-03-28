const express = require('express');
const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('<h1>🚀 Hello From Kubernetes !!!</h1>');
});

app.get('/health', (req, res) => {
    res.json({ status: 'OK' });
});

app.get('/api', (req, res) => {
    res.json({
        message: "Hello from DevOps App",
        timestamp: new Date()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})i;
