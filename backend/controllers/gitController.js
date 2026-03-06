const axios = require("axios");
const ViewedProfile = require("../models/ViewedProfile");
const StarredRepo = require("../models/StarredRepo");

exports.searchUsers = async (req, res) => {
    try {
        const query = req.params.query;

        const response = await axios.get(
            `https://api.github.com/search/users?q=${query}`
        );

        res.json(response.data.items);

    } catch (error) {
        res.status(500).json({ message: "Error searching users" });
    }
};


exports.getUserProfile = async (req, res) => {

    try {

        const username = req.params.username;

        const response = await axios.get(
            `https://api.github.com/users/${username}`
        );

        const user = response.data;

        // check if profile already exists
        let profile = await ViewedProfile.findOne({ username: user.login });

        if (profile) {

            profile.view_count += 1;
            profile.last_viewed = new Date();

            await profile.save();

        } else {

            profile = new ViewedProfile({
                username: user.login,
                avatar_url: user.avatar_url,
                bio: user.bio
            });

            await profile.save();

        }

        res.json(user);

    } catch (error) {

        res.status(404).json({ message: "User not found" });

    }

};


exports.getUserRepos = async (req, res) => {

    try {

        const username = req.params.username;

        const response = await axios.get(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=10`
        );

        res.json(response.data);

    } catch (error) {

        res.status(500).json({ message: "Error fetching repositories" });

    }

};


exports.getRecentProfiles = async (req, res) => {

    try {

        const profiles = await ViewedProfile
            .find()
            .sort({ last_viewed: -1 })
            .limit(10);

        res.json(profiles);

    } catch (error) {

        res.status(500).json({ message: "Error fetching recent profiles" });

    }

};


exports.starRepo = async (req, res) => {

    try {

        const { repo_name, owner, language, stars, repo_url } = req.body;

        // prevent duplicate starred repos
        const existing = await StarredRepo.findOne({ repo_url });

        if (existing) {
            return res.json({ message: "Repository already starred" });
        }

        const repo = new StarredRepo({
            repo_name,
            owner,
            language,
            stars,
            repo_url
        });

        await repo.save();

        res.json({
            message: "Repository starred successfully",
            repo
        });

    } catch (error) {

        res.status(500).json({ message: "Error starring repository" });

    }

};


exports.getStarredRepos = async (req, res) => {

    try {

        const repos = await StarredRepo
            .find()
            .sort({ starred_date: -1 });

        res.json(repos);

    } catch (error) {

        res.status(500).json({ message: "Error fetching starred repos" });

    }

};


exports.deleteStarredRepo = async (req, res) => {

    try {

        const id = req.params.id;

        await StarredRepo.findByIdAndDelete(id);

        res.json({ message: "Repository removed from starred list" });

    } catch (error) {

        res.status(500).json({ message: "Error deleting repo" });

    }

};