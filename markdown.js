import { Embed, getFile } from "./embed.js"
import { marked } from "https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js"

export class MarkdownBlock extends Embed {
	constructor () {
		super()
		this.create()
	}

	async create () {
		this.text = this.textContent
		this.innerText = ""
		this.textContent = ""
		await this.getSourceData()
		if (this.source != "") {
			await this.getSourceData()
		}
		this.writeMd(this.text)
	}

	/**
	 * 
	 * @param {string} text 
	 */
	async writeMd (text) {
		// debugger
		let buffer = []
		let indentM = 0
		let l1empty = false
		for (let char of text) {
			if (char == '\n') {
				l1empty = true
				indentM = 0
				continue
			}
			if (char == ' ' || char == '\t') {
				indentM++
				continue
			}
			break
		}
		let start = 0
		if (!l1empty) {
			start = indentM
		}
		for (let pt = start; pt < text.length; pt++) {
			buffer.push(text[pt])
			if (text[pt] == '\n') {
				pt += indentM
			}
		}
		this.innerHTML = await marked.parse(buffer.join(""))

		/**
		 * 
		 * @param {HTMLElement} element 
		 * @param {(element: HTMLElement) => void} func 
		 */
		async function recursiveOp (element, func) {
			for (let child of element.children) {
				func(child)
				recursiveOp(child, func)
			}
		}

		recursiveOp(this, (element) => {
			element.classList.add("markdown")
		})
	}
}

customElements.define("auto-markdown", MarkdownBlock)
// customElements.define("a-md", MarkdownBlock)