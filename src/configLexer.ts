import type { Token } from "./configParser.js";

export class SimpleConfigLexer {
  TOKEN_PATTERNS: [string, RegExp][] = [
    ["COMMENT", /#.*/],
    ["LBRACE", /\{/],
    ["RBRACE", /\}/],
    ["SEMICOLON", /;/],
    ["STRING", /"[^"]*"/],
    ["WORD", /[a-zA-Z0-9_./\-]+/],
    ["WHITESPACE", /[ \t\r\n]+/],
  ];

  config_text: string;
  tokens: Token[];

  constructor(config_text: string) {
    this.config_text = config_text;
    this.tokens = this.tokenize();
  }

  tokenize(): Token[] {
    const pattern = this.TOKEN_PATTERNS.map(
      ([name, regex]) => `(?<${name}>${regex.source})`
    ).join("|");
    const token_re = new RegExp(pattern, "y");

    let pos = 0
    const tokens: Token[] = []

    while (pos < this.config_text.length) {
        token_re.lastIndex = pos;
        const match = token_re.exec(this.config_text)
        if (!match) {
            throw new Error(`Unexpected character at position ${pos}: ${this.config_text[pos]}`)
        }

        let kind: string | null = null

        if(match.groups) {
            for (const [name, value] of Object.entries(match.groups)) {
                if (value !== undefined) {
                    kind = name
                    break
                }
            }
        }

        const value = match[0]

        if (!["WHITESPACE", "COMMENT"].includes(kind!)) {
            if (kind === 'STRING') {
                tokens.push([kind, value.replace(/^"|"$/g, "")])
            } else {
                tokens.push([kind!, value])
            }
        }

        pos = match.index! + match[0].length;
    }
    return tokens
  }
}