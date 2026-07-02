require("./db/database");

const app = require("./app");
const { startWorker } = require("./services/queueWorker");

const PORT = 3000;

startWorker();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});