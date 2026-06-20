const daysModel = require("../model/days.model");

// POST - Create Task
// const createTask = async (req, res) => {
//     try {
//         const { count,title, description } = req.body;

//         const task = await taskModel.create({
//             count,title, description,  user: req.userId
//         });

//         res.status(201).json(task);

//     } catch (err) {
//         console.log(err)
//         res.status(500).json({ message: "Internal Server Error" });
//     }
// }

const createCount = async (req, res) => {
    try {
        const { dayscount } = req.body;

        const task = await daysModel.create({
            dayscount,  user: req.userId
        });

        res.status(201).json(task);

    } catch (err) {
        console.log(err)
        res.status(500).json({ message: "Internal Server Error" });
    }
}

// GET latest days count and whether user already logged today
const getdays = async (req, res) => {
    try {
        const latest = await daysModel.findOne({
            user: req.userId,
        }).sort({ _id: -1 });

        const today = new Date().toDateString();
        const loggedToday = latest
            ? new Date(latest.createdAt).toDateString() === today
            : false;

        res.status(200).json({
            dayscount: latest ? latest.dayscount : "0",
            loggedToday,
        });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};


module.exports = { createCount, getdays };