import { Octokit } from 'octokit';
import dotenv from 'dotenv';

dotenv.config();

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN
});

// MAKE SURE THE WORD 'export' IS HERE:
export const getGitHubData = async (username) => {
  try {
    const { data: profile } = await octokit.rest.users.getByUsername({
      username,
    });

    const { data: repos } = await octokit.rest.repos.listForUser({
      username,
      sort: 'updated',
      per_page: 20,
    });

    const { data: events } = await octokit.rest.activity.listPublicEventsForUser({
      username,
      per_page: 50,
    });

    return { profile, repos, events };
  } catch (error) {
    console.error("GitHub API Error:", error.message);
    throw new Error(error.status === 404 ? "User not found" : "GitHub API error");
  }
};