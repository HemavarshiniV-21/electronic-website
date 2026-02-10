import mongoose from "mongoose";

const cctvConfigSchema = new mongoose.Schema({
  cameraType: {
    type: String,
    required: true,
    enum: ["HD", "IP", "Night Vision", "360°", "PTZ", "Wireless"],
    trim: true
  },

  cameraCost: {
    type: Number,
    required: true,
    min: 0
  },

  installationCost: {
    type: Number,
    required: true,
    min: 0
  },

  dvrCost: {
    type: Number,
    default: 0,
    min: 0
  },

  nvrCost: {
    type: Number,
    default: 0,
    min: 0
  },

  pricingRules: {
    roomSize: {
      small: {
        max: { type: Number },
        multiplier: { type: Number }
      },
      medium: {
        min: { type: Number },
        max: { type: Number },
        multiplier: { type: Number }
      },
      large: {
        min: { type: Number },
        max: { type: Number },
        multiplier: { type: Number }
      },
      xlarge: {
        min: { type: Number },
        multiplier: { type: Number }
      }
    },

    cameraCount: {
      base: {
        min: { type: Number },
        max: { type: Number },
        discount: { type: Number }
      },
      medium: {
        min: { type: Number },
        max: { type: Number },
        discount: { type: Number }
      },
      large: {
        min: { type: Number },
        max: { type: Number },
        discount: { type: Number }
      },
      xlarge: {
        min: { type: Number },
        discount: { type: Number }
      }
    }
  },

  description: {
    type: String
  },

  features: {
    type: [String]
  },

  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

const CCTVConfig = mongoose.model("CCTVConfig", cctvConfigSchema);
export default CCTVConfig;
