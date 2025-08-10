"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidEmail = isValidEmail;
exports.isNonEmpty = isNonEmpty;
exports.assert = assert;
function isValidEmail(email) {
    // Validação simples, suficiente para testes
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function isNonEmpty(text) {
    return typeof text === "string" && text.trim().length > 0;
}
function assert(condition, message) {
    if (!condition) {
        throw new Error(message);
    }
}
//# sourceMappingURL=validations.js.map