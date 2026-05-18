const express=require('express');
const contorller=require('../controller/todo-controller')

const router=express.Router();


router.post('/add',contorller.AddTodo);
router.get('/get',contorller.getTodo);
router.delete('/delete/:id',contorller.deletelist)
router.put('/update/:id',contorller.updatetodolist)



module.exports=router;