import { URLRepository } from "../../domain/ports/urlRepository";
import { URL } from "../../domain/entities/url";

export class MockURLRepository implements URLRepository {
  private urls: URL[] = [];

  save(url: URL): URL {
    this.urls.push(url);
    return url;
  }

  findById(id: string): URL | undefined {
    return this.urls.find(url => url.id === id);
  }

  deleteById(id: string): void {
    const index = this.urls.findIndex(url => url.id === id);
    if (index !== -1) {
      this.urls.splice(index, 1);
    }
  }

  exists(id: string): boolean {
    return this.urls.some(url => url.id === id);
  }
}
