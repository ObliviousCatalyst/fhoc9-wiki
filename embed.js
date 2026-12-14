/**
 * get a file
 * @param {string} source 
 */
export async function getFile (source) {
	let res = await fetch(source)
	return await res.text()
}

export class DomEmbed extends HTMLElement {
	constructor () {
		super()
		this.create()
	}

	async create () {
		let src = this.getAttribute("src") ?? ""
		let html = await getFile(src)
		this.innerHTML = html
	}
}

customElements.define("dom-embed", DomEmbed)