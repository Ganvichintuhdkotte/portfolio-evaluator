/**
 * Scoring Logic based on Project Brief weights:
 * Activity: 25%, Quality: 20%, Diversity: 20%, Community: 20%, Hiring: 15%
 */
export const calculateScores = (profile, repos, events) => {
  // 1. Activity Score (25%) - Based on recent event count
  const activityScore = Math.min(events.length * 2, 100);

  // 2. Code Quality (20%) - Based on stars and forks
  const totalStars = repos.reduce((acc, repo) => acc + repo.stargazers_count, 0);
  const qualityScore = Math.min(totalStars * 5, 100);

  // 3. Diversity (20%) - Based on number of unique languages used
  const languages = new Set(repos.map(repo => repo.language).filter(Boolean));
  const diversityScore = Math.min(languages.size * 20, 100);

  // 4. Community (20%) - Based on followers
  const communityScore = Math.min(profile.followers * 2, 100);

  // 5. Hiring Ready (15%) - Based on bio, email, and hireable status
  let hiringScore = 0;
  if (profile.bio) hiringScore += 30;
  if (profile.blog || profile.email) hiringScore += 40;
  if (profile.public_repos > 10) hiringScore += 30;

  // Final Weighted Calculation
  const overall = Math.round(
    (activityScore * 0.25) +
    (qualityScore * 0.20) +
    (diversityScore * 0.20) +
    (communityScore * 0.20) +
    (hiringScore * 0.15)
  );

  return {
    activity: activityScore,
    quality: qualityScore,
    diversity: diversityScore,
    community: communityScore,
    hiring: hiringScore,
    overall
  };
};