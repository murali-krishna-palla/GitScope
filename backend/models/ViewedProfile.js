const mongoose = require("mongoose");

const viewedProfileSchema = new mongoose.Schema({

    username: String,
    avatar_url: String,
    bio: String,

    view_count: {
        type: Number,
        default: 1
    },

    last_viewed: {
        type: Date,
        default: Date.now
    }

});

module.exports = mongoose.model("ViewedProfile", viewedProfileSchema);