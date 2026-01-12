/**
 * Proxy utility for socket.io and HTTP connections
 *
 * Respects standard HTTP_PROXY/HTTPS_PROXY environment variables
 */

import { HttpsProxyAgent } from 'https-proxy-agent'

/**
 * Get proxy agent if HTTPS_PROXY or HTTP_PROXY env var is set
 * @returns HttpsProxyAgent instance or undefined if no proxy configured
 */
export function getProxyAgent(): HttpsProxyAgent<string> | undefined {
    const proxyUrl = process.env.HTTPS_PROXY || process.env.https_proxy ||
                     process.env.HTTP_PROXY || process.env.http_proxy

    if (!proxyUrl) {
        return undefined
    }

    return new HttpsProxyAgent(proxyUrl)
}

/**
 * Check if a proxy is configured via environment variables
 */
export function isProxyConfigured(): boolean {
    return !!(process.env.HTTPS_PROXY || process.env.https_proxy ||
              process.env.HTTP_PROXY || process.env.http_proxy)
}
