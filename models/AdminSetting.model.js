import mongoose from "mongoose";

const adminSettingSchema = mongoose.Schema({
  acceptOrders: {
    type: Boolean,
    default: true
  },
  deliveryPincodes: [
    {
    type : String
    }
  ]
});


export default mongoose.model("AdminSetting", adminSettingSchema);