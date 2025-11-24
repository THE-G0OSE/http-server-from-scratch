/**
 * Raised when the parser determines that the data buffer does not yet
 * contain a full HTTP message. Signals to the server: “this input is
 * valid so far, but you need to read more bytes before retrying parse.”
 */

export class IncompleteMessageError extends Error {
  constructor(message?: string) {
    super(message || "Data buffer does not contain a full HTTP message yet");

    this.name = "IncompleteMessageError";

    Object.setPrototypeOf(this, IncompleteMessageError.prototype);
  }
}

/**
 * Raised when the parser finds a structural or syntactic problem in the
 * data buffer that cannot be fixed by reading more bytes. Signals to the
 *    server: “this request is malformed—respond with an error (e.g. 400 Bad Request).
 */

export class InvalidMessageError extends Error {
  constructor(message?: string) {
    super(message || "Data buffer does not contain valid HTTP message yet");

    this.name = "InvalidMessageError";

    Object.setPrototypeOf(this, InvalidMessageError.prototype);
  }
}

export class HTTPMessage {
  method: string;
  url: string;
  version: string;
  headers: Record<string, string>;
  body: Uint8Array;
  constructor(
    method: string,
    url: string,
    version: string,
    headers: Record<string, string>,
    body: Uint8Array
  ) {
    this.method = method;
    this.url = url;
    this.version = version;
    this.headers = headers;
    this.body = body;
  }
  toString() {
    const snippet = this.body.slice(0, 100);
    return `HTTPMessage(method=${this.method}, url=${this.url}, \n version=${this.version}, headers=${this.headers}, \n body=${snippet}...)`;
  }
}