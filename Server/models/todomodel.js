const mongoose = require('mongoose');


const todolist =new mongoose.Schema({
    task: {
        type: String,
        required: true
    }
})

const todo = mongoose.model('todos', todolist);
module.exports = todo;