import { URLService } from "../../app/services/urlService";
import { MockURLRepository } from "../../adapters/database/MockURLRepository";


describe("URLService", () => {
  let urlService: URLService;
  let urlRepository: MockURLRepository;
  const baseUrl = "http://localhost:8080";

  beforeEach(() => {
    urlRepository = new MockURLRepository();
    urlService = new URLService(urlRepository, baseUrl);
  });

  test("should create a short URL", async () => {
    const longUrl = "https://www.example.com";
    const newUrl = await urlService.createShortUrl(longUrl);
    expect(newUrl.longUrl).toBe(longUrl);
    expect(newUrl.shortUrl).toContain(baseUrl);
  });

  test("should retrieve a long URL by id", async () => {
    const longUrl = "https://www.example.com";
    const newUrl = await urlService.createShortUrl(longUrl);
    const retrievedUrl = await urlService.getLongUrl(newUrl.id);
    expect(retrievedUrl?.longUrl).toBe(longUrl);
  });

  test("should delete a URL by id", async () => {
    const longUrl = "https://www.example.com";
    const newUrl = await urlService.createShortUrl(longUrl);
    await urlService.deleteUrl(newUrl.id);
    const retrievedUrl = await urlService.getLongUrl(newUrl.id);
    expect(retrievedUrl).toBeUndefined();
  });

  test("should reject invalid URL format", async () => {
    await expect(urlService.createShortUrl("not-a-url")).rejects.toThrow("Invalid URL format");
  });

  test("should reject non-http/https protocols", async () => {
    await expect(urlService.createShortUrl("ftp://example.com")).rejects.toThrow("Only HTTP and HTTPS URLs are supported");
  });

  test("should handle collisions", async () => {
    const longUrl = "https://www.example.com";
    const first = await urlService.createShortUrl(longUrl);
    urlRepository.save({ id: first.id, longUrl: "https://other.com", shortUrl: `${baseUrl}/${first.id}` });
    const second = await urlService.createShortUrl(longUrl);
    expect(second.id).not.toBe(first.id);
  });
});
