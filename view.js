
const path = require('path');
const fs = require('fs/promises');

async function pageCalculator(res) {
    const filePath = path.join(__dirname, 'public', 'main.html');

    const html = await fs.readFile(filePath, 'utf8');

    res.status(200).send(html);
}

function pageResult(res, data) {
    res.status(data.status).send(`
        <!DOCTYPE html>
        <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>BMI Result</title>
                <link rel="stylesheet" href="/style.css">
            </head>
            <body>
                <div class="container">
                    <div class="calculator">
                        <h1 class="result ${data.category}">
                            ${data.result}
                        </h1>
                        <a href="/">Calculate again</a>
                    </div>
                </div>
            </body>
        </html>
    `);
}

module.exports = {
    pageCalculator,
    pageResult
};
