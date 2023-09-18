import axios from 'axios'
import Url from '@/modules/Helper/Url.ts'
import { QuestionAnswerStatisticResult } from '@/types/modules/QuestionAnswerStatistic'
import ApplicationException from '@/exceptions/ApplicationException.ts'
import Client from '@/modules/Base/Client.ts'
import { injectable } from 'inversify'
import { Loggable } from '@/types/interfaces'

@injectable()
export default class QuestionAnswerStatistic implements Loggable {
	get logger() {
		return Client.logger.getSubLogger({
			name: '答题统计'
		})
	}

	async loadToday() {
		const response = await axios.get<{
			result: boolean
			msg: string
		}>(Url.generateUsingCurrentDomain('/testing/loadTodayQuestionCount'), {
			withCredentials: true
		})

		if (!response.data.result) {
			return [0, 0, 100] satisfies QuestionAnswerStatisticResult
		}

		const data = response.data.msg.split(';').map(value => {
			return parseInt(value)
		})

		const [total, actual, accuracy] = data

		if (
			data.some(value => {
				return Number.isNaN(value)
			})
		) {
			throw new ApplicationException('今日答题统计数据异常').setLogger(
				this.logger
			)
		}

		return [total, actual, accuracy] satisfies QuestionAnswerStatisticResult
	}

	async loadTotal() {
		const response = await axios.get<{
			finishedCount: number
			correctCount: number
			percent: number
		}>(Url.generateUsingCurrentDomain('/testing/searchQuestionCount'), {
			withCredentials: true
		})

		const data = [
			response.data.finishedCount,
			response.data.correctCount,
			response.data.percent
		] satisfies QuestionAnswerStatisticResult

		if (
			data.some(value => {
				return Number.isNaN(value)
			})
		) {
			throw new ApplicationException('总计答题统计数据异常').setLogger(
				this.logger
			)
		}

		return data
	}
}
