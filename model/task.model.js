const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    count:{
        type: String,
        required:true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
   
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "users"
    }
});

const Task = mongoose.model("tasks", taskSchema);

module.exports = Task;