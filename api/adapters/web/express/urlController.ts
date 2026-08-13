import { Request, Response, NextFunction } from "express";
import { URLService } from "../../../app/services/urlService";

export class URLController {
  constructor(private urlService: URLService) {}

  shortenUrl = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { url } = req.body;
      if (!url) {
        return res.status(400).json({ message: "Missing field: url" });
      }
      const newUrl = await this.urlService.createShortUrl(url);
      return res.status(201).json(newUrl);
    } catch (error) {
      next(error);
    }
  };

  redirectUrl = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const url = await this.urlService.getLongUrl(id);
      if (url) {
        return res.redirect(302, url.longUrl);
      } else {
        return res.status(404).json({ message: "URL not found" });
      }
    } catch (error) {
      next(error);
    }
  };

  deleteShortUrl = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      await this.urlService.deleteUrl(id);
      return res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
