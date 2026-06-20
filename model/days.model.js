const mongoose = require("mongoose");

const daySchema = new mongoose.Schema({
    dayscount:{
        type: String,
        required:true
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "users"
    }
}, { timestamps: true });

const Days = mongoose.model("days", daySchema);

module.exports = Days;