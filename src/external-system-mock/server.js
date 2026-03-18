const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
        status: "VIP",
        balance: 5000,
        active: true,
        source: "Legacy-ERP-Mock"
    }));
});

server.listen(8081, () => {
    console.log("✅ External System Mock (ERP) running on port 8081");
});