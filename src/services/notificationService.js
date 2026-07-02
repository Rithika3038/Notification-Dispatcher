const db = require("../db/database");

function createNotification(event_id, recipient, callback) {
  db.run(
    `INSERT INTO notifications
     (event_id,recipient,channel,status)
     VALUES(?,?,?,?)`,
    [event_id, recipient, "email", "pending"],
    function (err) {
      callback(err, this.lastID);
    }
  );
}

module.exports = {
  createNotification,
};