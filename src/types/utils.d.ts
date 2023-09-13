export type MaybePromise<T> = T | Promise<T>
export type Construct<T> = new (...args: never[]) => T
