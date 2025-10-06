import { Schema, model, Types } from 'mongoose';

export interface IOrder {
    user: Types.ObjectId;
    truck: Types.ObjectId;
    status: 'created' | 'in_transit' | 'completed';
    pickup: Types.ObjectId;
    dropoff: Types.ObjectId;
}

const orderSchema = new Schema<IOrder>({
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    truck: { type: Schema.Types.ObjectId, ref: 'Truck', required: true },
    status: {
        type: String,
        enum: ['created', 'in_transit', 'completed'],
        default: 'created',
    },
    pickup: { type: Schema.Types.ObjectId, ref: 'Location', required: true },
    dropoff: { type: Schema.Types.ObjectId, ref: 'Location', required: true },
}, { timestamps: true });

export default model<IOrder>('Order', orderSchema);
