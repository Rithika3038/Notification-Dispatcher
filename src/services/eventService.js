const db = require("../db/database");

function saveEvent(event_type, data, callback) {
  db.run(
    `INSERT INTO events(event_type,payload)
     VALUES(?,?)`,
    [event_type, JSON.stringify(data)],
    function (err) {
      callback(err, this.lastID);
    }
  );
}

module.exports = {
  saveEvent,
};