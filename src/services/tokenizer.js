import { encode, decode } from 'gpt-tokenizer';

/**
 * Counts the number of tokens in the given input.
 * @param {string|object} input - The text or JSON object to tokenize.
 * @returns {number} The token count.
 */
export const countTokens = (input) => {
    if (!input) return 0;

    let text = input;
    if (typeof input === 'object') {
        try {
            text = JSON.stringify(input, null, 2);
        } catch (e) {
            console.warn("Failed to stringify object for tokenization", e);
            return 0;
        }
    }

    const encoded = encode(String(text));
    return encoded.length;
};

/**
 * Returns the individual tokens of the input as strings.
 * @param {string} input 
 * @returns {string[]}
 */
export const getTokens = (input) => {
    if (!input) return [];
    try {
        const encoded = encode(String(input));
        return encoded.map(id => decode([id]));
    } catch (e) {
        console.error("Tokenization error:", e);
        return [input];
    }
};
