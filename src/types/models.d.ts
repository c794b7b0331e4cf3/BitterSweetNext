export interface Question {
	id?: number
	options?: Record<string, string>
	question_id?: number
	relative_path?: string
	answers?: string[]
}
