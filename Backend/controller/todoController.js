import todoSchema from "../model/todoSchema.js";

//create task

export const addTodo = async (req, res) => {
    try {
        const { title } = req.body;
        const { description } = req.body;

        const existing = await todoSchema.findOne({ title, userId: req.userId });

        if (existing) {
            return res.status(409).json({
                success: false,
                message: "Todo already exists"
            });
        }

        const data = await todoSchema.create({
            title,
            description,
            userId: req.userId
        });

        return res.status(201).json({
            success: true,
            message: "Task created successfully.",
            data
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};



//get all task

export const getAll = async (req, res) => {
    try {
        const todos = await todoSchema.find({ userId: req.userId })
        return res.status(201).json({
            success: true,
            message: "Task fetched successfully",
            data: todos
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


//delet task
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const todo = await todoSchema.findOneAndDelete({
            _id: id,
            userId: req.userId
        });

        if (!todo) {
            return res.status(404).json({
                success: false,
                message: "Todo not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Todo deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
