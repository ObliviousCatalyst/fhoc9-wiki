export const defaultStyle = new CSSStyleSheet()
await defaultStyle.replace(
	`
	text-embed, auto-markdown {
		display: block;
	}
	`
)
document.adoptedStyleSheets.push(defaultStyle)
/**
 * get a file
 * @param {string} source 
 */
export async function getFile (source) {
	let res = await fetch(source)
	return await res.text()
}

export class Embed extends HTMLElement {
	source
	text
	constructor () {
		super()
		this.source = this.getAttribute("src") ?? ""
	}

	async getSourceData () {
		this.text = await getFile(this.source)
	}
}

export class DomEmbed extends Embed {
	constructor () {
		super()
		this.create()
	}

	async create () {
		await this.getSourceData()
		this.innerHTML = this.text
	}
}

export class TextEmbed extends Embed {
	constructor () {
		super()
		this.create()
	}

	async create () {
		await this.getSourceData()
		this.innerText = this.text
	}
}

customElements.define("dom-embed", DomEmbed)
customElements.define("text-embed", TextEmbed)