const db = require("../db/database");

const queue = [];

function addToQueue(task) {
  queue.push(task);
}

function startWorker() {
  setInterval(() => {
    if (queue.length === 0) return;

    const task = queue.shift();

    const delay = Math.floor(Math.random() * 500) + 500;

    setTimeout(() => {
      const success = Math.random() > 0.1;

      const status = success ? "completed" : "failed";

      db.run(
        `UPDATE notifications
         SET status=?,
             retry_count=retry_count+?,
             updated_at=CURRENT_TIMESTAMP
         WHERE id=?`,
        [status, success ? 0 : 1, task.notification_id],
        (err) => {
          if (err) {
            console.error(err);
          } else {
            console.log(
              `Notification ${task.notification_id}: ${status}`
            );
          }
        }
      );
    }, delay);
  }, 100);
}

module.exports = {
  addToQueue,
  startWorker,
};