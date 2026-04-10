import mongoose from 'mongoose';

const ReportSchema = new mongoose.Schema({
  username: { 
    type: String, 
    required: true, 
    unique: true, 
    index: true 
  },
  avatarUrl: { type: String },
  name: { type: String },
  bio: { type: String },
  followers: { type: Number },
  publicRepos: { type: Number },
  
  scores: {
    activity: { type: Number },
    codeQuality: { type: Number },
    diversity: { type: Number },
    community: { type: Number },
    hiringReady: { type: Number },
    overall: { type: Number }
  },

  topRepos: [
    {
      name: String,
      stars: Number,
      forks: Number,
      language: String,
      description: String
    }
  ],

  languages: [{ name: String, percent: Number }],
  heatmapData: { type: mongoose.Schema.Types.Mixed }, 
  
  cachedAt: { 
    type: Date, 
    default: Date.now 
  },
  expiresAt: { 
    type: Date, 
    index: { expires: 0 } 
  }
}, { timestamps: true });

export default mongoose.model('Report', ReportSchema);