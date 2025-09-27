export type GithubUser = {
    avatar_url: string; login: string; name: string | null; bio: string | null;
    followers: number; following: number; public_repos: number;
    html_url: string; company: string | null; location: string | null; blog: string | null;
  };
  
  export type GithubRepo = {
    id: number; name: string; stargazers_count: number;
    html_url: string; description: string | null; language: string | null;
  };
  
  