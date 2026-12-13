const rootSelector = '[data-js-collections]'

class Card {
    selectors = {
        root: rootSelector,
        card: '[data-js-card]',
        button: '[data-js-button-wallet]',
        crossButton: '[data-js-cross-card-button]',
    }

    stateClasses = {
        isActive: 'is-active',
    }

    constructor(rootElement) {
        this.rootElement = rootElement
        this.buttonWallet = rootElement.querySelectorAll(this.selectors.button)
        this.cardElement = rootElement.querySelector(this.selectors.card)
        this.crossButton = rootElement.querySelector(this.selectors.crossButton)

        this.bindEvents()
    }

    onButtonClick = (event) => {
        this.cardElement.classList.add(this.stateClasses.isActive)
        event.stopPropagation()
    }

    onCrossButtonClick = () => {
        this.cardElement.classList.remove(this.stateClasses.isActive)
    }

    onDocumentClick = (event) => {
        const { target } = event
        let flag = false

        if (this.cardElement.classList.contains(this.stateClasses.isActive)) {
            if (!target.closest(this.selectors.card) && !target.matches(this.selectors.card)) {
                this.onCrossButtonClick()
                flag = true
            }
        }

        if (flag) {
            event.preventDefault()
        }
    }

    bindEvents() {
        document.addEventListener('click', this.onDocumentClick)
        this.buttonWallet.forEach((buttonElement) => {
            buttonElement.addEventListener('click', this.onButtonClick)
        })
        this.crossButton.addEventListener('click', this.onCrossButtonClick)
    }
}

class CardCollections {
    constructor() {
        this.init()
    }

    init() {
        document.querySelectorAll(rootSelector).forEach((collection) => {
            new Card(collection)
        })
    }
}

export default CardCollections