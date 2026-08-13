import { URLRepository } from "../../domain/ports/urlRepository";
import { URL as UrlEntity } from "../../domain/entities/url";
import { v4 as uuidv4 } from "uuid";

export class URLService {
  constructor(private urlRepository: URLRepository, private baseUrl: string) {}

  async createShortUrl(longUrl: string): Promise<UrlEntity> {
    this.validateUrl(longUrl);

    let id: string;
    let exists = false;
    let attempts = 0;
    const maxAttempts = 10;

    do {
      id = uuidv4().slice(0, 6);
      exists = await this.urlRepository.exists(id);
      attempts++;
    } while (exists && attempts < maxAttempts);

    if (exists) {
      throw new Error("Could not generate a unique short URL ID");
    }

    const shortUrl = `${this.baseUrl}/${id}`;
    const newUrl: UrlEntity = { id, longUrl, shortUrl };
    return this.urlRepository.save(newUrl);
  }

  async getLongUrl(id: string): Promise<UrlEntity | undefined> {
    return this.urlRepository.findById(id);
  }

  async deleteUrl(id: string): Promise<void> {
    return this.urlRepository.deleteById(id);
  }

  private validateUrl(url: string): void {
    if (!url || typeof url !== "string") {
      throw new Error("URL is required");
    }

    let parsed: globalThis.URL;
    try {
      parsed = new URL(url);
    } catch {
      throw new Error("Invalid URL format");
    }

    if (!["http:", "https:"].includes(parsed.protocol)) {
      throw new Error("Only HTTP and HTTPS URLs are supported");
    }
  }
}
