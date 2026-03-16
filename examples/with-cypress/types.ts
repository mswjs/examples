export type CypressRequest = {
  body: unknown
  headers: Record<string, string | string[]>
  method: string
  url: string
}

export type CypressStaticResponse = {
  statusCode: number
  headers?: Record<string, string>
  body?: string | object | boolean | ArrayBuffer | null
}
