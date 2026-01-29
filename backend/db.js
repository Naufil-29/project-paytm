const mongoose = require('mongoose');

async function connectToDb() { 
    try{
    await mongoose.connect("mongodb+srv://shaikhnaufil2908_db:Burg3167Man@paytm-db.kd1comr.mongodb.net/PAYTMDB");
    console.log("connected to MongoDB")
    }
    catch(err){ 
        console.error("cant connect to db", err.message);
    }
};

connectToDb();

const userSchema = new mongoose.Schema({ 
    first_name:{ 
        type: String,
        required: true
    },
    last_name:{ 
        type: String,
        required: true
    },
    username: { 
        type: String,
        unique: true,
        required: true
    },
    password:{ 
        type: String,
        required: true
    }
});

const AccountSchema = new mongoose.Schema({ 
    userId: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    balance: { 
        type: Number,
        required: true
    }
})
const Account = new mongoose.model("Account", AccountSchema);
const User = new mongoose.model("User", userSchema);

module.exports = { 
    User,
    Account
}
