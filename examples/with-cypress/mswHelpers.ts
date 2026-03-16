import type { RequestHandler } from 'msw'
import type { CypressRequest, CypressStaticResponse } from './types'

const getRequestBody = ({ body, method }: CypressRequest) => {
  if (body == null || method === 'GET' || method === 'HEAD') {
    return undefined
  }

  if (
    typeof body === 'string' ||
    body instanceof Blob ||
    body instanceof FormData ||
    body instanceof URLSearchParams ||
    body instanceof ArrayBuffer
  ) {
    return body
  }

  return JSON.stringify(body)
}

const getRequestHeaders = (
  headers: CypressRequest['headers'],
): Record<string, string> => {
  return Object.fromEntries(
    Object.entries(headers).map(([key, value]) => [
      key,
      Array.isArray(value) ? value.join(', ') : String(value),
    ]),
  )
}

export function createMswRequest(req: CypressRequest) {
  return new Request(req.url, {
    method: req.method,
    headers: getRequestHeaders(req.headers),
    body: getRequestBody(req),
  })
}

export async function toCypressResponse(
  response: Response,
): Promise<CypressStaticResponse> {
  const textBody = await response.text()
  const headers: Record<string, string> = {}

  response.headers.forEach((value, key) => {
    headers[key] = value
  })

  if (!textBody.length) {
    return {
      statusCode: response.status,
      headers,
    }
  }

  return {
    statusCode: response.status,
    headers,
    body: /json/i.test(response.headers.get('content-type') ?? '')
      ? JSON.parse(textBody)
      : textBody,
  }
}

export async function resolveMswResponse(
  req: CypressRequest,
  handlers: RequestHandler[],
): Promise<CypressStaticResponse | null> {
  const request = createMswRequest(req)
  const requestId = `${req.method}:${req.url}:${Date.now()}`

  for (const handler of handlers) {
    const result = await handler.run({ request, requestId })

    if (result?.response) {
      return toCypressResponse(result.response)
    }
  }

  return null
}
