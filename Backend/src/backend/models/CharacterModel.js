const mongoose = require("mongoos");

const characterSchema = mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    // Name of Character
    name: {
        type: String,
        required: true
    },
    // Total Strength stat character has
    strength: {
        type: Number,
        required: true
    },
    // Characters max carry weight
    maxCarry: {
        type: Number,
        required: true
    },
    // Character inventory reference
    // charInventory: {
    //     type: [{character: String,
    //             item: String
    //     }],
    // }
});

const CharacterModel = mongoose.model("Character", characterSchema);

module.exports = {
    CharacterModel
}