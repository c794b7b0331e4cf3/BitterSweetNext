export default class Base64 {
	static convertFromBlob(data: Blob) {
		return new Promise<string>((resolve, reject) => {
			const reader = new FileReader()

			reader.onloadend = () => {
				if (reader.result === null) {
					reject('Blob 读取失败')
				}

				resolve(<string>reader.result)
			}

			reader.onerror = reject
			reader.readAsDataURL(data)
		})
	}
}
