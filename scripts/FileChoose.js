const rootSelector = '[data-js-label]'

class FileChoose {
    selectors = {
        root: rootSelector,
        file: '[data-js-file]',
        text: '[data-js-text]',
        input: '[data-js-input]',
    }

    stateClasses = {
        isChoosen: 'is-choosen',
    }

    constructor(rootElement) {
        this.rootElement = rootElement
        this.file = this.rootElement.querySelector(this.selectors.file)
        this.text = this.rootElement.querySelector(this.selectors.text)
        this.input = this.rootElement.querySelector(this.selectors.input)
        this.bindEvents()
    }

    onChange = (event) => {
        const { target } = event
        const nameFile = target.value.split('\\').at(-1)

        this.text.textContent = nameFile

        this.input.classList.toggle(
            this.stateClasses.isChoosen,
            nameFile ? true : false
        )
    }

    bindEvents() {
        this.file.addEventListener('change', this.onChange)
    }
}

class FileCollection {
    constructor() {
        this.init()
    }

    init() {
        document.querySelectorAll(rootSelector).forEach((element) => {
            new FileChoose(element)
        })
    }
}

export default FileCollection