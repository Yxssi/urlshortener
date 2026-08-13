import { URLRepository } from "../../domain/ports/urlRepository";
import { URL } from "../../domain/entities/url";
import { Pool, QueryResult } from "pg";

export class PostgresURLRepository implements URLRepository {
  constructor(private pool: Pool) {}

  async save(url: URL): Promise<URL> {
    await this.pool.query(
      "INSERT INTO urls (id, long_url, short_url) VALUES ($1, $2, $3)",
      [url.id, url.longUrl, url.shortUrl]
    );
    return url;
  }

  async findById(id: string): Promise<URL | undefined> {
    const result: QueryResult = await this.pool.query(
      "SELECT id, long_url, short_url FROM urls WHERE id = $1",
      [id]
    );
    if (result.rows.length === 0) {
      return undefined;
    }
    return this.rowToUrl(result.rows[0]);
  }

  async deleteById(id: string): Promise<void> {
    await this.pool.query("DELETE FROM urls WHERE id = $1", [id]);
  }

  async exists(id: string): Promise<boolean> {
    const result: QueryResult = await this.pool.query(
      "SELECT 1 FROM urls WHERE id = $1 LIMIT 1",
      [id]
    );
    return result.rows.length > 0;
  }

  private rowToUrl(row: any): URL {
    return {
      id: row.id,
      longUrl: row.long_url,
      shortUrl: row.short_url,
    };
  }
}
