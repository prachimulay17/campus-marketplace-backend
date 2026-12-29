import { Notification } from "../models/notification.model.js";
import { asyncHandler } from "../middlewares/error.middleware.js";

// GET /api/notifications
// Returns the 20 most recent notifications for the logged-in user
export const getNotifications = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const notifications = await Notification.find({ userId })
    .sort({ createdAt: -1 })
    .limit(20)
    .lean();

  res.status(200).json({
    success: true,
    data: { notifications },
  });
});

// GET /api/notifications/unread-count
// Returns just the unread count — used for the navbar badge
export const getUnreadCount = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const count = await Notification.countDocuments({ userId, isRead: false });

  res.status(200).json({
    success: true,
    data: { count },
  });
});

// PATCH /api/notifications/:id/read
// Marks a single notification as read
export const markAsRead = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { id } = req.params;

  const notification = await Notification.findOneAndUpdate(
    { _id: id, userId },
    { isRead: true },
    { new: true }
  );

  if (!notification) {
    return res.status(404).json({
      success: false,
      message: "Notification not found",
    });
  }

  res.status(200).json({
    success: true,
    data: { notification },
  });
});

// PATCH /api/notifications/mark-all-read
// Marks all notifications for the user as read
export const markAllAsRead = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  await Notification.updateMany({ userId, isRead: false }, { isRead: true });

  res.status(200).json({
    success: true,
    message: "All notifications marked as read",
  });
});
