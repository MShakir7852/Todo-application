const todo = require('../models/todomodel')

const AddTodo = async (req, res) => {
    try {
        const { task } = req.body;

        const newlist = new todo({
           task: task
        })
        await newlist.save();
        res.status(200).json({ message: "todo added successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}


const getTodo = async (req, res) => {
    try {
        const get = await todo.find();
        res.status(200).json({ data: get })
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const deletelist = async (req, res) => {
    const id = req.params.id;
    try {
        await todo.findByIdAndDelete(id);
        res.status(200).json({ message: "todo deleted successfully" })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const updatetodolist = async (req, res) => {
    const id = req.params.id;
    const { task } = req.body;
    try {
        const updateddata = await todo.findByIdAndUpdate(id,
            {
            task: task
            }
            , { new: true }
        );
        res.status(201).json({ message: "todo updated successfully", updateddata });
    } catch (error) {
        res.status(500).json({ message: error.message })
    }

}
module.exports = { AddTodo, getTodo, deletelist, updatetodolist }