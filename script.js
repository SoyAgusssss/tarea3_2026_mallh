// Expresión regular
function isValidISBN(isbn) {
    const isbnRegex = /^97[89]-\d{2}-\d{4}-\d{3}-\d{1}$/;
    return isbnRegex.test(isbn);
}

// ¿Es un libro?
function isBook(obj) {
    return obj &&
        typeof obj === 'object' &&
        obj.hasOwnProperty('ISBN') &&
        obj.hasOwnProperty('title');
}

// Verificar Book
function checkBook(book) {
    if (!isBook(book)) throw new Error("No es un Book");
    if (!isValidISBN(String(book.ISBN))) throw new Error("El ISBN no tiene el formato correcto");
}

/*
1. LISTA
*/
const MAX_SIZE_LIST = 10;




