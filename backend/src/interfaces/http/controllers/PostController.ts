import type { Request, Response } from "express";
import type { PublicPosts } from "../../../application/post/PublicPosts";

export class PostController {
  constructor(private readonly posts: PublicPosts) {}

  /** GET /api/posts?category=&limit= — public, live posts without bodies */
  list = async (req: Request, res: Response) => {
    res.json({ posts: await this.posts.list(req.query) });
  };

  /** GET /api/posts/:slug — public, one live post with its body */
  get = async (req: Request, res: Response) => {
    res.json({ post: await this.posts.get(String(req.params.slug)) });
  };
}
