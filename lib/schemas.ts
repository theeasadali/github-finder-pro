
import { z } from "zod";
export const GithubUserSchema = z.object({
  avatar_url: z.string().url(),
  login: z.string(),
  name: z.string().nullable(),
  bio: z.string().nullable(),
  followers: z.number(),
  following: z.number(),
  public_repos: z.number(),
  html_url: z.string().url(),
  company: z.string().nullable(),
  location: z.string().nullable(),
  blog: z.string().nullable(),
});
export const GithubRepoSchema = z.array(z.object({
  id: z.number(),
  name: z.string(),
  stargazers_count: z.number(),
  html_url: z.string().url(),
  description: z.string().nullable(),
  language: z.string().nullable(),
}));
