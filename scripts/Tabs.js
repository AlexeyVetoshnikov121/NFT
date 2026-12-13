const rootSelector = '[data-js-tabs]'

class Tabs {
    selectors = {
        button: '[data-js-button]',
        panel: '[data-js-panel]',
    }

    stateClasses = {
        isActive: 'is-active',
    }

    stateAttributes = {
        tabIndex: 'tabindex',
        ariaSelected: 'ariaSelected',
    }

    constructor(rootElement) {
        this.rootElement = rootElement
        this.buttonElements = rootElement.querySelectorAll(this.selectors.button)
        this.contentPanels = rootElement.querySelectorAll(this.selectors.panel)
        this.state = this.getProxyState({
            activeIndex: this.buttonElements[0],
        })

        this.bindEvents()
    }

    getProxyState(object) {
        return new Proxy(object, {
            get: (target, value) => {
                return target[value]
            },
            set: (target, value, newValue) => {
                target[value] = newValue

                this.updateUI()

                return true
            },
        }
        )
    }

    updateUI() {
        const { activeIndex } = this.state

        this.buttonElements.forEach((buttonElement, index) => {

            if (index === activeIndex) {
                buttonElement.classList.add(this.stateClasses.isActive)
                buttonElement.setAttribute(this.stateAttributes.ariaSelected, 'true')
                buttonElement.setAttribute(this.stateAttributes.tabIndex, 0)
                buttonElement.focus()
            } else {
                buttonElement.classList.remove(this.stateClasses.isActive)
                buttonElement.setAttribute(this.stateAttributes.ariaSelected, 'false')
                buttonElement.setAttribute(this.stateAttributes.tabIndex, -1)
            }
        })

        this.contentPanels.forEach((panelElement, index) => {
            if (index === activeIndex) {
                panelElement.classList.add(this.stateClasses.isActive)
            } else {
                panelElement.classList.remove(this.stateClasses.isActive)
            }

        })
    }

    onRight = () => {
        const checkIndex = this.state.activeIndex + 1 === this.buttonElements.length
        ? 0
        : this.state.activeIndex + 1
        this.state.activeIndex = checkIndex
    }

    onLeft = () => {
        const checkIndex = this.state.activeIndex === 0
        ? this.buttonElements.length - 1
        : this.state.activeIndex - 1
        this.state.activeIndex = checkIndex
    }

    onKeyDown = (event) => {
        const { code, target } = event
        const objectKeys = {
            ArrowRight: this.onRight,
            ArrowLeft: this.onLeft,
        }[code]

        if (target.matches('.tabs__button')) {
            if (objectKeys) {
                objectKeys()
            }
        }
    }


    onButtonClick = (event) => {
        const { target } = event

        const indexButton = [...this.buttonElements].findIndex((button) => {
            if (button === target) {
                return true
            }
        })

        this.state.activeIndex = indexButton
    }

    bindEvents() {
        this.buttonElements.forEach((buttonElement) => {
            buttonElement.addEventListener('click', this.onButtonClick)
        })
        document.addEventListener('keydown', this.onKeyDown)
    }
}

class TabsCollection {
    constructor() {
        this.init()
    }

    init() {
        document.querySelectorAll(rootSelector).forEach((tabElement) => {
            new Tabs(tabElement)
        })
    }
}

export default TabsCollection
