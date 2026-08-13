import { URL } from "../entities/url";

export interface URLRepository {
  save(url: URL): URL | Promise<URL>;
  findById(id: string): URL | undefined | Promise<URL | undefined>;
  deleteById(id: string): void | Promise<void>;
  exists(id: string): boolean | Promise<boolean>;
}
