import Report from '../models/Report.js';
import { getGitHubData } from '../services/githubService.js';
import { calculateScores } from '../services/scoringService.js';

/**
 * Controller to handle fetching and scoring a single GitHub profile.
 * Implements 24-hour caching as required by the project brief.
 */
export const getProfile = async (req, res) => {
  const { username } = req.params;

  try {
    // 1. Check MongoDB for a cached report first
    const cachedReport = await Report.findOne({ username });
    
    if (cachedReport) {
      console.log(`--- Serving cached report for ${username} ---`);
      return res.json(cachedReport);
    }

    // 2. If not cached, fetch fresh data from GitHub Service
    console.log(`--- Fetching fresh data for ${username} ---`);
    const { profile, repos, events } = await getGitHubData(username);

    // 3. Run the Scoring Engine logic
    const scores = calculateScores(profile, repos, events);

    // 4. Save to MongoDB with a 24-hour expiration date
    const newReport = await Report.create({
      username,
      avatarUrl: profile.avatar_url,
      name: profile.name || username,
      bio: profile.bio,
      followers: profile.followers,
      publicRepos: profile.public_repos,
      scores,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours from now
    });

    res.json(newReport);
  } catch (error) {
    console.error("Controller Error:", error.message);
    res.status(404).json({ message: error.message || "User not found" });
  }
};

/**
 * Placeholder for Bonus Comparison Mode
 */
export const getComparison = async (req, res) => {
  res.status(501).json({ message: "Comparison mode coming soon!" });
};