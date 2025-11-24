import { SimpleConfigLexer } from "./configLexer.js";

const config_text = `
server {
  listen 8080;
  location / {
    root /var/www;
  }
}
`;

const lexer = new SimpleConfigLexer(config_text)

lexer.tokens.map(([token_type, value]) => {
    console.log(`${token_type} => ${value}`)
})
