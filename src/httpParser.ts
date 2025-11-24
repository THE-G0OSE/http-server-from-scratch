import { findSequenceOfBytes } from "./helpers.js";
import { HTTPMessage, IncompleteMessageError, InvalidMessageError } from "./httpClasses.js";


export class HTTPParser {
  static parse_message(data: Uint8Array): [HTTPMessage | null, number] {
    if (!data) return [null, 0];

    const encoder = new TextEncoder();
    const decoder = new TextDecoder("iso-8859-1");

    const sep: Uint8Array = encoder.encode("\r\n\r\n");

    const idx = findSequenceOfBytes(data, sep);

    if (idx === -1) {
      throw new IncompleteMessageError(
        "Incomplete headers: missing CRLF CRLF separator"
      );
    }

    const header_text = decoder.decode(data.slice(0, idx));
    const rest = data.slice(idx + sep.length, data.length + 1);

    const lines = header_text.split("\r\n");
    const start_line = lines[0]!;
    const header_lines = lines.slice(1, lines.length + 1);

    const parts = start_line.split(" ", 2);

    if (parts.length !== 3) {
      throw new InvalidMessageError(`Malformed start line: ${start_line}`);
    }

    const [method, url, version] = parts;
    let body: Uint8Array
    let consumed: number

    const headers: Record<string, string> = {};

    header_lines.forEach((line) => {
      if (!line) return;
      if (!line.includes(":"))
        throw new InvalidMessageError(`Bad header line: ${line}`);
      const [name, value] = line.split(":", 1);
      headers[name!.trim().toLowerCase()] = value!.trim();
    });

    const length_hdr = headers["content-length"]
    if (length_hdr) {
        try {
            const length = Number(length_hdr)
        } catch (err) {
            throw new InvalidMessageError(`Invalid Content-Length value: ${length_hdr}`)
        }
        if (rest.length < length) {
            throw new IncompleteMessageError(`Body incomplete: expected ${length} bytes, got {}`)
        }
        body = rest
        consumed = idx + sep.length + length
    } else {
        body = encoder.encode("")
        consumed = idx + sep.length
    }
    const message = new HTTPMessage(method!, url!, version!, headers, body)
    return [message, consumed]
  }
}