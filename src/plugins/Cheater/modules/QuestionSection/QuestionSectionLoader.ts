import axios from 'axios'
import Url from '@/modules/Helper/Url.ts'
import QuestionSection from '@/plugins/Cheater/modules/QuestionSection/QuestionSection.ts'

export default class QuestionSectionLoader {
	static async fromFavorite() {
		const result: QuestionSection[] = []

		const response = await axios.get<HTMLElement>(
			Url.generateUsingCurrentDomain('/testing/favorite'),
			{
				responseType: 'document',
				withCredentials: true
			}
		)

		for (const box of response.data.querySelectorAll<HTMLElement>(
			'.box1 .icp'
		)) {
			const id = box.getAttribute('name')

			const response = await axios.get<
				{
					code: number
				}[]
			>(
				Url.generateUsingCurrentDomain(
					`/testing/outline/favorite/${id}`
				),
				{
					withCredentials: true
				}
			)

			for (const item of response.data) {
				const response = await axios.get<HTMLElement>(
					Url.generateUsingCurrentDomain(
						`/testing/favorite/${item.code}`
					),
					{
						responseType: 'document',
						withCredentials: true
					}
				)

				const sections =
					response.data.querySelectorAll<HTMLElement>('.sec')
				const lastPageContainer =
					response.data.querySelector<HTMLElement>('.page:last-child')
				const lastPage =
					lastPageContainer === null
						? 1
						: parseInt(lastPageContainer.innerText)

				for (const element of Array.from(sections)) {
					result.push(new QuestionSection(element))
				}

				for (let i = 2; i <= lastPage; i++) {
					const response = await axios.get<HTMLElement>(
						Url.generateUsingCurrentDomain(
							`/testing/favorite/${item.code}?page=${i}`
						),
						{
							responseType: 'document',
							withCredentials: true
						}
					)

					const sections =
						response.data.querySelectorAll<HTMLElement>('.sec')

					for (const element of Array.from(sections)) {
						result.push(new QuestionSection(element))
					}
				}
			}
		}

		return result
	}

	static fromCurrentDocument() {
		const elements = document.querySelectorAll<HTMLElement>('.sec')

		return Array.from(elements).map(section => {
			return new QuestionSection(section)
		})
	}
}
