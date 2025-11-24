import type { Token } from "./types.js";

export class SimpleConfigParser {
    tokens: Token[]
    constructor(tokens: Token[]) {
        this.tokens = tokens
    }
}