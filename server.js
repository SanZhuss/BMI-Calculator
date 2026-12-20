
const app = require('./app');

const PORT = 3000;

function startServer() {
    app.listen(PORT, () => {
        console.log(`BMI Calculator is running on port ${PORT}`);
    });
}

startServer();
