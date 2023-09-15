export type Nullable<T> = T | null
export type MaybePromise<T> = T | Promise<T>

export type Construct<T, TArgs extends Array = never[]> = new (
	...args: TArgs
) => InstanceType<T>
