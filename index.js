export function println(n) {
    console.log(n)
}

export function len(n) {
    return n?.length ?? 0
}

export function type(n) {
    return typeof n
}

export function str(n) {
    return String(n)
}

export function int(n) {
    return parseInt(n)
}

export function input(msg) {
    if (typeof prompt !== "undefined") {
        return prompt(msg)
    }
    throw new Error("input() works only in browser")
}

export function square(n) {
    return n**2
}

export function sqrt(n) {
    return n**(0.5)
}

export function abs(n) {
    return Math.abs(n)
}

export function pow(a, b) {
    return a ** b
}

export function round(n) {
    return Math.round(n)
}

export function floor(n) {
    return Math.floor(n)
}

export function ceil(n) {
    return Math.ceil(n)
}

export function max(arr) {
    return Math.max(...arr)
}

export function min(arr) {
    return Math.min(...arr)
}

export function rand(start = 0, end = 1) {
    return Math.random() * (end - start) + start
}
export function upper(str) {
    return str.toUpperCase()
}

export function lower(str) {
    return str.toLowerCase()
}

export function reverse(str) {
    return [...str].reverse().join("")
}

export function count(str, ch) {
    return [...str].filter(c => c === ch).length
}

export function isPalindrome(str) {
    str = str.toLowerCase()
    return str === reverse(str)
}
export function sum(arr) {
    return arr.reduce((a, b) => a + b, 0)
}

export function avg(arr) {
    return sum(arr) / arr.length
}

export function unique(arr) {
    return [...new Set(arr)]
}

export function flatten(arr) {
    return arr.flat(Infinity)
}

export function chunk(arr, size) {
    let res = []
    for (let i = 0; i < arr.length; i += size) {
        res.push(arr.slice(i, i + size))
    }
    return res
}
export function range(start, end, step = 1) {
    let arr = []
    for (let i = start; i < end; i += step) {
        arr.push(i)
    }
    return arr
}

export function times(n, fn) {
    for (let i = 0; i < n; i++) fn(i)
}
export function isArray(n) {
    return Array.isArray(n)
}

export function isObject(n) {
    return n !== null && typeof n === "object"
}

export function isNumber(n) {
    return typeof n === "number" && !isNaN(n)
}

export function isString(n) {
    return typeof n === "string"
}

export function isEmpty(n) {
    if (Array.isArray(n) || typeof n === "string") return n.length === 0
    if (typeof n === "object") return Object.keys(n).length === 0
    return false
}
export function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
}

export function now() {
    return Date.now()
}

export function timer(fn) {
    const start = Date.now()
    fn()
    return Date.now() - start
}
export function all(arr, fn) {
    return arr.every(fn)
}

export function any(arr, fn) {
    return arr.some(fn)
}

export function clamp(n, min, max) {
    return Math.min(Math.max(n, min), max)
}
