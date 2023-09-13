import axios from 'axios'
import Url from '@/modules/Helper/Url.ts'
import { QuestionAnswerStatisticResult } from '@/types/modules/QuestionAnswerStatistic'

export default class QuestionAnswerStatistic {
	static async loadToday() {
		const response = await axios.get<{
			result: boolean
			msg: string
		}>(Url.generateUsingCurrentDomain('/testing/loadTodayQuestionCount'), {
			withCredentials: true
		})

		if (!response.data.result) {
			return [0, 0, 100] satisfies QuestionAnswerStatisticResult
		}

		const [total, actual, accuracy] = response.data.msg
			.split(';')
			.map(Number)

		return [total, actual, accuracy] satisfies QuestionAnswerStatisticResult
	}

	static async loadTotal() {
		const response = await axios.get<{
			finishedCount: number
			correctCount: number
			percent: number
		}>(Url.generateUsingCurrentDomain('/testing/searchQuestionCount'), {
			withCredentials: true
		})

		return [
			response.data.finishedCount,
			response.data.correctCount,
			response.data.percent
		] satisfies QuestionAnswerStatisticResult
	}
}
