const {Schema,model} = require("mongoose");
const bcrypt= require('bcrypt');
const { defalultImagePath } = require("../secret");

const userSchema = new Schema({    
    name: {
        type: String,
        required: [true,"User name is required"],
        trim: true,
        maxlength:[31,"User name maximum can be 31 characters"],
        minlength:[3,"minimum 3 character needed"]
    },
    email: {
        type: String,
        required: [true,"User email is required"],
        trim: true,
        unique:true,
        lowercase:true,
    },
     password: {
        type: String,
        required: [true,"User password is required"],
        trim: true,
        minlength:[6,"minimum 3 character needed"],
        set: (v)=> bcrypt.hashSync(v,bcrypt.genSaltSync(10)),
    },
    image:{
        type:String,
        defalut: defalultImagePath,
    },
    address:{
        type: String,
        required:[true," address required"],
    },
    phone:{
        type: String,
        required: [true, 'user phone number is required'],
    },
    isAdmin:{
        type: Boolean,
        default: false,
    },
    isBanned:{
        type: Boolean,
        default:false,
    },

},{timestamps:true});

const User = model('users',userSchema);

module.exports = User;