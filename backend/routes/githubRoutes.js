const express = require("express");
const router = express.Router();

const {
    searchUsers,
    getUserProfile,
    getUserRepos,
    getRecentProfiles,
    starRepo,
    getStarredRepos,
    deleteStarredRepo
} = require("../controllers/gitController");

// Search GitHub users
router.get("/search-users/:query", searchUsers);

// Get user profile
router.get("/user/:username", getUserProfile);

// Get user repos
router.get("/user/:username/repos", getUserRepos);

// Recently viewed profiles
router.get("/recent-profiles", getRecentProfiles);

// Star a repo
router.post("/star-repo", starRepo);

// Get starred repos
router.get("/starred-repos", getStarredRepos);

// Delete starred repo
router.delete("/star-repo/:id", deleteStarredRepo);

module.exports = router;

