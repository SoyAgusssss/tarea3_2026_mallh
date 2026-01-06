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

// Crear lista
function createList() {
    return [];
}

// Verificar si está vacía
function isEmpty(list) {
    return list.length === 0;
}

// Verificar si está llena
function isFull(list) {
    return list.length >= MAX_SIZE_LIST;
}

// Capacidad de la lista
function size(list) {
    return list.length;
}

// Añadir a la lista
function add(list, elem) {
    checkBook(elem);
    if (isFull(list)) throw new Error("La lista está llena");
    list.push(elem);
    return list.length;
}

// Aañadir a la lista con posición específica
function addAt(list, elem, index) {
    checkBook(elem);
    if (isFull(list)) throw new Error("La lista está llena");
    if (index < 0 || index > list.length) throw new Error("El índice está fuera de los límites de la lista");
    list.splice(index, 0, elem);
    return list.length;
}

// Devolver en la lista
function get(list, index) {
    if (index < 0 || index >= list.length) throw new Error("El índice está fuera de los límites de la lista");
    return list[index];
}

// Imprimir lista
function toStringList(list) {
    return list.map(b => b.title).join("-");
}

// Devolver el elemento indicado
function indexOf(list, elem) {
    checkBook(elem);
    for (let i = 0; i < list.length; i++) {
        if (list[i].ISBN === elem.ISBN) return i;
    }
    return -1;
}

// Devolver el último
function lastIndexOf(list, elem) {
    checkBook(elem);
    for (let i = list.length - 1; i >= 0; i--) {
        if (list[i].ISBN === elem.ISBN) return i;
    }
    return -1;
}

// Devolver capacidad máxima
function capacity(list) {
    return MAX_SIZE_LIST;
}

// Limpiar lista
function clear(list) {
    list.length = 0;
}

// Devolver el primero de la lista
function firstElement(list) {
    if (isEmpty(list)) throw new Error("La lista está vacía");
    return list[0];
}

// Devolver el último
function lastElement(list) {
    if (isEmpty(list)) throw new Error("La lista está vacía");
    return list[list.length - 1];
}

// Eliminar el elemento según orden
function remove(list, index) {
    if (index < 0 || index >= list.length) throw new Error("El índice está fuera de los límites de la lista");
    return list.splice(index, 1)[0];
}

// Eliminar elemento
function removeElement(list, elem) {
    checkBook(elem);
    let idx = indexOf(list, elem);
    if (idx === -1) return false;
    list.splice(idx, 1);
    return true;
}

// Reemplazar por el indicado
function set(list, elem, index) {
    checkBook(elem);
    if (index < 0 || index >= list.length) throw new Error("El índice está fuera de los límites de la lista");
    let old = list[index];
    list[index] = elem;
    return old;
}

// 2. LISTA ORDENADA

const ORDERED_LIST_MAX_SIZE = 10;

function createOrderedList() {
    return [];
}

function isEmptyOrdered(list) {
    return list.length === 0;
}

function isFullOrdered(list) {
    return list.length >= ORDERED_LIST_MAX_SIZE;
}

function sizeOrdered(list) {
    return list.length;
}

function addOrdered(list, elem) {
    checkBook(elem);
    if (isFullOrdered(list)) throw new Error("La lista está llena");
    let idx = list.findIndex(book => book.ISBN > elem.ISBN);
    if (idx === -1) {
        list.push(elem);
    } else {
        list.splice(idx, 0, elem);
    }
    return list.length;
}

function getOrdered(list, index) {
    if (index < 0 || index >= list.length) throw new Error("El índice está fuera de los límites");
    return list[index];
}

function toStringOrdered(list) {
    return list.map(b => b.title).join("-");
}

function indexOfOrdered(list, elem) {
    checkBook(elem);
    for (let i = 0; i < list.length; i++) {
        if (list[i].ISBN === elem.ISBN) return i;
    }
    return -1;
}

function lastIndexOfOrdered(list, elem) {
    checkBook(elem);
    for (let i = list.length - 1; i >= 0; i--) {
        if (list[i].ISBN === elem.ISBN) return i;
    }
    return -1;
}

function capacityOrdered(list) {
    return ORDERED_LIST_MAX_SIZE;
}

function clearOrdered(list) {
    list.length = 0;
}

function firstElementOrdered(list) {
    if (isEmptyOrdered(list)) throw new Error("La lista está vacía");
    return list[0];
}

function lastElementOrdered(list) {
    if (isEmptyOrdered(list)) throw new Error("La lista está vacía");
    return list[list.length - 1];
}

function removeOrdered(list, index) {
    if (index < 0 || index >= list.length) throw new Error("El índice está fuera de los límites");
    return list.splice(index, 1)[0];
}

function removeElementOrdered(list, elem) {
    checkBook(elem);
    let idx = indexOfOrdered(list, elem);
    if (idx === -1) return false;
    list.splice(idx, 1);
    return true;
}


