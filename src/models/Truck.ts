import { Schema, model, Types }  from "mongoose";

export interface ITruck {
    user: Types.ObjectId;
    year: string;
    color: string;
    plates: string;
}

const TruckSchema = new Schema<ITruck>({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    year: { type: String, required: true },
    color: { type: String, required: true },
    plates: { type: String, required: true, unique: true }
}, { timestamps: true });

export default model<ITruck>('Truck', TruckSchema);