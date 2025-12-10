const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

let isReady = false;

// Simulate startup delay for Readiness Probe
setTimeout(() => {
    isReady = true;
    console.log('Application is now READY to accept traffic.');
}, 30000); // 30 seconds delay

// ROOT Endpoint
app.get('/', (req, res) => {
    res.send('Hello! This is the Kubernetes Learning App. \nTry /health, /ready, or /stress.');
});

// LIVENESS Probe Endpoint
// Returns 200 OK if the app is alive.
app.get('/health', (req, res) => {
    res.status(200).send('OK - I am alive');
});

// READINESS Probe Endpoint
// Returns 200 OK only when the app is ready to serve traffic.
// Returns 503 Service Unavailable otherwise.
app.get('/ready', (req, res) => {
    if (isReady) {
        res.status(200).send('OK - I am ready');
    } else {
        res.status(503).send('Not Ready - Still starting up...');
    }
});

// CPU Stress Endpoint
// Simulates high CPU usage for Resource Management demo.
app.get('/stress', (req, res) => {
    const start = Date.now();
    console.log('Starting CPU stress...');
    // Heavy calculation loop
    while (Date.now() - start < 5000) {
        Math.sqrt(Math.random());
    }
    console.log('Finished CPU stress.');
    res.send('CPU stress test completed (5 seconds).');
});

// Background Task Simulation
// Logs a message every 5 seconds to simulate a background worker.
setInterval(() => {
    console.log(`[Background Task] System time: ${new Date().toISOString()} - Processing background work...`);
}, 5000);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log('Waiting 30s before becoming READY...');
});
