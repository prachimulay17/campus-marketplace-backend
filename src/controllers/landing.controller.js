import { Item } from "../models/item.model.js";
import { User } from "../models/user.model.js";
import { asyncHandler } from "../middlewares/error.middleware.js";

// Simple in-memory cache — avoids a DB hit on every landing page load
let statsCache = null;
let statsCacheTime = 0;
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export const getLandingStats = asyncHandler(async (req, res) => {
  const now = Date.now();

  // Return cached result if still fresh
  if (statsCache && now - statsCacheTime < CACHE_TTL_MS) {
    return res.status(200).json({
      success: true,
      data: statsCache,
    });
  }

  // Fetch real counts from MongoDB in parallel
  const [listingCount, userCount, soldCount] = await Promise.all([
    Item.countDocuments({ isSold: false }),
    User.countDocuments({ isVerified: true }),
    Item.countDocuments({ isSold: true }),
  ]);

  statsCache = { listingCount, userCount, soldCount };
  statsCacheTime = now;

  res.status(200).json({
    success: true,
    data: statsCache,
  });
});
