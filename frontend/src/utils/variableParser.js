const VARIABLE_REGEX = /\{\{([a-zA-Z_$][a-zA-Z0-9_$]*)\}\}/g;

const RESERVED_KEYWORDS = new Set([
  'break', 'case', 'catch', 'class', 'const', 'continue', 'debugger', 'default',
  'delete', 'do', 'else', 'export', 'extends', 'finally', 'for', 'function',
  'if', 'import', 'in', 'instanceof', 'new', 'return', 'super', 'switch',
  'this', 'throw', 'try', 'typeof', 'var', 'void', 'while', 'with', 'yield',
  'let', 'static', 'enum', 'await', 'implements', 'interface', 'package',
  'private', 'protected', 'public', 'null', 'true', 'false'
]);

export function isValidJSIdentifier(str) {
  if (!str || typeof str !== 'string') return false;
  if (!/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(str)) return false;
  return !RESERVED_KEYWORDS.has(str);
}

export function extractVariables(text) {
  const variables = new Set();
  const regex = new RegExp(VARIABLE_REGEX.source, 'g');
  let match;
  while ((match = regex.exec(text)) !== null) {
    const varName = match[1];
    if (isValidJSIdentifier(varName)) {
      variables.add(varName);
    }
  }
  return Array.from(variables);
}