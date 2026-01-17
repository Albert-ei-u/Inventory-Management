import mongoose from "mongoose";

const purchaseSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product",
        required: true,
    },
    quantity:{
        type: Number,
        required: true,
        min: 0,
    },
    purchasePrice: {
        type: Number,
        required: true,
        min: 0,
    },
    date:{
        type: Date,
        default: Date.nowx
    }
});

const Purchase = mongoose.model("Purchase", purchaseSchema);

export default Purchase;