import { MockURLRepository } from "../../../adapters/database/MockURLRepository";
import { URL } from "../../../domain/entities/url";

describe("MockURLRepository", () => {
  let urlRepository: MockURLRepository;

  beforeEach(() => {
    urlRepository = new MockURLRepository();
  });

  test("should save and retrieve a URL", () => {
    const url: URL = { id: "1", longUrl: "https://www.example.com", shortUrl: "http://localhost:8080/1" };
    urlRepository.save(url);
    const retrievedUrl = urlRepository.findById("1");
    expect(retrievedUrl).toEqual(url);
  });

  test("should return undefined for non-existent URL", () => {
    const retrievedUrl = urlRepository.findById("nonExistentId");
    expect(retrievedUrl).toBeUndefined();
  });

  test("should delete a URL", () => {
    const url: URL = { id: "1", longUrl: "https://www.example.com", shortUrl: "http://localhost:8080/1" };
    urlRepository.save(url);
    urlRepository.deleteById("1");
    const retrievedUrl = urlRepository.findById("1");
    expect(retrievedUrl).toBeUndefined();
  });

  test("should not throw when deleting a non-existent URL", () => {
    expect(() => urlRepository.deleteById("nonExistentId")).not.toThrow();
  });

  test("should return true when a URL exists", () => {
    const url: URL = { id: "1", longUrl: "https://www.example.com", shortUrl: "http://localhost:8080/1" };
    urlRepository.save(url);
    expect(urlRepository.exists("1")).toBe(true);
    expect(urlRepository.exists("nonExistentId")).toBe(false);
  });
});
