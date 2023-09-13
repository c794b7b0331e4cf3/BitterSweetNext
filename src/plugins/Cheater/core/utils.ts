import { AlphabetAnswer, IndexAnswer } from '@/plugins/Cheater/types'

export function convertAlphabetAnswerToNumber(answers: AlphabetAnswer[]) {
	return answers.map(answer => {
		return {
			A: 0,
			B: 1,
			C: 2,
			D: 3,
			E: 4
		}[answer]
	})
}

export function convertNumberAnswerToAlphabet(answers: IndexAnswer[]) {
	return answers.map(answer => {
		return {
			0: 'A',
			1: 'B',
			2: 'C',
			3: 'D',
			4: 'E'
		}[answer]
	})
}
