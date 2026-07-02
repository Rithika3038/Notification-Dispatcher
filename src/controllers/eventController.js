const { saveEvent } = require("../services/eventService");
const { createNotification } = require("../services/notificationService");
const { addToQueue } = require("../services/queueWorker");

exports.createEvent = (req, res) => {
  const { event_type, recipient, data } = req.body;

  if (!event_type || !recipient) {
    return res.status(400).json({
      error: "event_type and recipient are required",
    });
  }

  saveEvent(event_type, data, (err, event_id) => {
    if (err) {
      return res.status(500).json({
        error: "Internal server error",
      });
    }

    createNotification(event_id, recipient, (err, notification_id) => {
      if (err) {
        return res.status(500).json({
          error: "Internal server error",
        });
      }

      addToQueue({
        event_id,
        notification_id,
      });

      return res.status(202).json({
        message: "Event accepted for processing",
        tracking_id: event_id,
        notification_id,
        status: "pending",
      });
    });
  });
};