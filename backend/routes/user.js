const express = require('express');
const zod = require("zod");
const userRouter = express.Router();
const {User, Account} = require("../db");
const {authMiddleware} = require("../middleware");
const JWT_SECRET = "PAY000AFTER"
const jwt = require("jsonwebtoken");

const signupSchema = zod.object({ 
    first_name: zod.string(),
    last_name: zod.string(),
    username: zod.string(),
    password: zod.string()
})

userRouter.post("/signup", async (req, res) => { 
    const {success} = signupSchema.safeParse(req.body);

    if(!success){ 
        return res.status(411).json({ 
            Msg: "email already taken! / incorrect inputs"
        });
    };

    const existingUser = await User.findOne({ 
        username: req.body.username
    });

    if(existingUser){ 
       return res.json({ 
            Msg: "email already taken! / incorrect inputs"
        }); 
    }

    const newUser = await User.create({ 
        first_name : req.body.first_name,
        last_name : req.body.last_name,
        username : req.body.username,
        password : req.body.password
    });
    const userId = newUser._id

      await Account.create({
        userId,
        balance: 1 + Math.random() * 10000
    })

    // const token = jwt.sign({ 
    //     userId
    // }, JWT_SECRET);

    res.status(200).json({ 
        Msg: "User created successfully",
        
    })
});

const signinBody = zod.object({ 
    username : zod.string(),
    password : zod.string()
})

userRouter.post("/signin", async (req, res) => { 
    const {success} = signinBody.safeParse(req.body);
    if(!success){ 
        return res.status(411).json({ 
            Msg: "incorrect inputs"
        })
    };

    const existingUser = await User.findOne({ 
        username : req.body.username,
        password : req.body.password
    })

     const userId = existingUser._id


     if (existingUser) {
        const token = jwt.sign({
            userId
        }, JWT_SECRET);
  
        res.json({
            token: token
        })
        return;
    }

    res.status(411).json({
        message: "Error while logging in"
    })
});

const updateBody = zod.object({ 
    password: zod.string().optional(),
    first_name: zod.string().optional(),
    last_name: zod.string().optional(),

})

userRouter.put("/", authMiddleware, async (req, res) => { 
    const { success } = updateBody.safeParse(req.body)
    if (!success) {
        res.status(411).json({
            message: "Error while updating information"
        })
    }

    const updatedUser = await User.updateOne({ _id: req.userId }, req.body);

    res.json({
        message: "Updated successfully",
        updatedUser
    })
});

userRouter.get("bulk", async (req, res) => { 
    const filter = req.body.filter || "";

    const users = await User.find({ 
        $or:[{ 
            first_name:{ 
                "$regex": filter
            },
            last_name:{ 
                "$regex": filter
            }
        }]
    })

    res.json({ 
        user:users.map(user => ({ 
           username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            _id: user._id
        }))
    })
})

module.exports = userRouter;