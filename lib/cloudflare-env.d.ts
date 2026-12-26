declare module 'cloudflare:workers' {
  interface Statement {
    bind(...values: unknown[]): Statement
    run(): Promise<{ meta: { changes: number } }>
    first<T = unknown>(): Promise<T | null>
    all<T = unknown>(): Promise<{ results: T[] }>
  }
  export const env: { DB: { prepare(sql: string): Statement } }
}
