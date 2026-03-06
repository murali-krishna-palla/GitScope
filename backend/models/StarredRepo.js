const mongoose = require("mongoose");

const starredRepoSchema = new mongoose.Schema({

    repo_name: String,
    owner: String,
    language: String,
    stars: Number,
    repo_url: String,

    starred_date: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("StarredRepo", starredRepoSchema);