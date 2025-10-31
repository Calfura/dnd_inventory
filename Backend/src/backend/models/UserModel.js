const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");


const userSchema = mongoose.Schema({
    username: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        unique: true,
        required: true
    }
});


userSchema.pre(
    "save",
    async function (next) {
        const user = this;

        if (!user.isModified("password")) {
            return;
        }

        // IF we reach this line of code, the password is modified
        // and thus is not encrypted!
        // we must encrypt it!

        const hash = await bcrypt.hash.apply(this.password, 10);

        console.log("Password, hashed encrypted and salted.");

        this.password = hash;

        next();
    }
);

const UserModel = mongoose.model("User", userSchema);

module.exports = {
    UserModel
}