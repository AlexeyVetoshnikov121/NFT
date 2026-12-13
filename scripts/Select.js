const rootElement = '[data-js-select]'

class Select {
    selectors = {
        button: '[data-js-open-button]',
        arrow: '[data-js-arrow]',
        dropdown: '[data-js-dropdown]',
        option: '[data-js-option]',
        title: '[data-js-select-title]',
    }

    stateClasses = {
        isOpen: 'is-open',
        isActive: 'is-active',
    }

    stateAttributes = {
        ariaExpanded: 'aria-expanded',
        tabIndex: 'tabindex',
        ariaSelected: 'aria-selected',
    }

    constructor(rootElement) {
        this.rootElement = rootElement
        this.button = this.rootElement.querySelector(this.selectors.button)
        this.arrow = this.rootElement.querySelector(this.selectors.arrow)
        this.dropdown = this.button.querySelector(this.selectors.dropdown)
        this.options = this.dropdown.querySelectorAll(this.selectors.option)
        this.title = this.rootElement.querySelector(this.selectors.title)
        this.optionElements = {
            activeIndex: 0,
            openDropDown: false,
        }
        
        this.bindEvents()
    }

    updateOption = (target) => {
        this.options.forEach((option) => {
            const isCheck = option === target ? true : false
            option.classList.toggle(
                this.stateClasses.isActive, 
                isCheck
            )
            option.setAttribute(
                this.stateAttributes.isActive,
                isCheck
            )
            option.setAttribute(
                this.stateAttributes.tabIndex,
                isCheck ? 0 : -1
            )
            this.title.textContent = isCheck ? option.textContent : this.title.textContent
        })

        if (document.body.classList.contains('is-theme')) {

        }
    }

    hoverOption = (event) => {
        const stateDocumentColor = document.body.classList.contains('is-theme')
        const { target } = event
        if (stateDocumentColor) {
            target.style.backgroundColor = 'white'
        } else {
            target.style.backgroundColor = 'black'
        }
    }

    blurOption = (event) => {
        const { target } = event
        target.style.backgroundColor = 'transparent'
    }

    updateUI = (key) => {
        const objectKeys = {
           ArrowUp: this.keyUp,
           ArrowDown: this.keyDown,
        }[key]

        if (this.optionElements.openDropDown) {
            objectKeys?.()
        }
    }

    keyUp = () => {
        const nextIndex = this.optionElements.activeIndex === 0 
            ? this.options.length - 1 
            : this.optionElements.activeIndex - 1
        this.optionElements.activeIndex = nextIndex

        this.updateOption(this.options[nextIndex])
    }

    keyDown = () => {
        const nextIndex = this.optionElements.activeIndex === this.options.length - 1 
            ? 0 
            : this.optionElements.activeIndex + 1
        this.optionElements.activeIndex = nextIndex

        this.updateOption(this.options[nextIndex])
    }

    onKeyDown = (event) => {
        const { target, key } = event
        if ((target.closest(this.selectors.button) === this.button || target === this.button)
            && key === ' ') {
            this.onClickButton()
        }
        this.updateUI(key)
    }

    onClickOption = (event) => {
        const { target } = event
        
        this.updateOption(target)
    }   

    onClickButton = () => {
        this.optionElements.openDropDown = this.optionElements.openDropDown ? false : true
        const switchDropdown = this.dropdown.classList.toggle(
            this.stateClasses.isOpen
        )
        const switchArrow = this.arrow.classList.toggle(
            this.stateClasses.isOpen
        )

        this.button.setAttribute(this.stateAttributes.ariaExpanded, switchDropdown)
        this.button.setAttribute(this.stateAttributes.tabIndex, switchDropdown ? -1 : 0)
        this.button.blur()
    }

    bindEvents() {
        this.button.addEventListener('click', this.onClickButton)
        this.options.forEach((option) => {
            option.addEventListener('click', this.onClickOption)
            option.addEventListener('pointerover', this.hoverOption)
            option.addEventListener('pointerout', this.blurOption)
        })
        document.addEventListener('keydown', this.onKeyDown)
    }
}

class SelectCollections {
    constructor() {
        this.init()
    }

    init() {
        document.querySelectorAll(rootElement).forEach((rootElement) => {
            new Select(rootElement)
        })
    }
}

export default SelectCollections
