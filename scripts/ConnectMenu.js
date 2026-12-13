const rootSelector = '[data-js-menu]'

class ContentMenu {
    selectors = {
        root: rootSelector,
        button: '[data-js-menu-button]',
        menu: '[data-js-menu-block]',
        cross: '[data-js-cross-button]',
    }

    stateClasses = {
        isVisible: 'is-visible',
        isBlur: 'is-blur',
    }

    constructor(rootElement) {
        this.rootElement = rootElement
        this.button = rootElement.querySelector(this.selectors.button)
        this.menu = rootElement.querySelector(this.selectors.menu)
        this.cross = rootElement.querySelector(this.selectors.cross)
        this.bindEvents()
    }

    openMenu = (event) => {
        this.menu.classList.add(this.stateClasses.isVisible)
        document.body.classList.add(this.stateClasses.isBlur)
        event.stopPropagation()
    }

    closeMenu = () => {
        this.menu.classList.remove(this.stateClasses.isVisible)
        document.body.classList.remove(this.stateClasses.isBlur)
    }

    checkTarget = (event) => {
        const { target } = event

        if (!target.closest(this.selectors.menu) && !target.matches(this.selectors.menu)) {
            this.closeMenu()
        }
    }

    bindEvents() {
        this.button.addEventListener('click', this.openMenu)
        this.cross.addEventListener('click', this.closeMenu)
        document.addEventListener('click', this.checkTarget)
    }
}

class ContentMenuCollection {
    constructor() {
        this.init()
    }

    init() {
        document.querySelectorAll(rootSelector).forEach((menuItem) => {
            new ContentMenu(menuItem)
        })
    }
}

export default ContentMenuCollection