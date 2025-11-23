import express from "express"
import Todo from "../models/todoModel.js"

const router = express.Router();

//get all todos
router.get("/",async (req,res)=>{
    try{
        const Todos = await Todo.find();
        res.status(200).json(Todos);

    }catch(error){
         res.status(500).json({ message: error.message });
    }

})

//add a new todo

router.post("/", async(req,res)=>{
    const todo = new Todo({
        task : req.body.task,
    })
    try{
        const newTodo = await todo.save();
        res.status(200).json(newTodo);

    }catch(error){
        res.status(500).json({message :error.message})
    }
})

//update existing to do

router.patch("/:id", async(req,res)=>{
try{
    const todo = await Todo.findById(req.params.id);
    if(!todo)return res.status(400).json({message:"Todo not found"});

    if(req.body.task!==undefined){
        todo.task = req.body.task;
    }
    if(req.body.completed!==undefined){
        todo.completed = req.body.completed;
    }

    const updatedTodo = await todo.save();
    res.json(updatedTodo);

}catch(error){
    res.status(400).json({message:error.message})
}
}
)
//deletea todo

router.delete("/:id", async(req,res)=>{
    try{
        await Todo.findByIdAndDelete(req.params.id);
        res.status(200).json({message: "To do got deleted!"});

    }catch(error){
        res.status(500).json({ message :error.message});
    }
})

export default router;
