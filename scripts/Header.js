const rootSelector = '[data-js-header]'

class Header {
    selectors = {
        root: rootSelector,
        overlay: '[data-js-header-overlay]',
        burgerButton: '[data-js-burger-button]',
    }

    stateClasses = {
        isExpanded: 'is-expanded',
        isSelected: 'is-selected',
    }

    constructor() {
        this.rootElement = document.querySelector(this.selectors.root)
        this.overlay = this.rootElement.querySelector(this.selectors.overlay)
        this.burgerButton = this.rootElement.querySelector(this.selectors.burgerButton)

        this.bindEvents()
    }

    onBurgerButtonClick = () => {
        const menuOpenOrClose = this.burgerButton.title === 'Open Menu'
        ? 'Close Menu'
        : 'Open Menu'

        this.burgerButton.classList.toggle(this.stateClasses.isSelected)
        this.burgerButton.title = menuOpenOrClose
        this.overlay.classList.toggle(this.stateClasses.isExpanded)
        this.overlay.classList.toggle('is-lock')
        document.documentElement.classList.toggle('is-lock')

    }

    bindEvents() {
        this.burgerButton.addEventListener('click', this.onBurgerButtonClick)
    }
}

export default Header