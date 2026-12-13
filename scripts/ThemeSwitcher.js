import ThemeSwitchElements from "./ThemeSwitchElements.js";

const rootSelector = '[data-js-document-theme]'

class ThemeSwitcher extends ThemeSwitchElements {
    selectors = {
        themeSwitcher: '[data-js-theme-switcher]',
        circle: '[data-js-circle]',
    }

    stateClasses = {
        isOn: 'is-on',
        isTheme: 'is-theme',
        themeLight: 'is-light',
        themeDark: 'is-dark',
    }

    constructor(rootElement) {
        super()
        this.rootElement = rootElement
        this.themeSwitcher = this.rootElement.querySelector(this.selectors.themeSwitcher)
        this.circle = this.rootElement.querySelector(this.selectors.circle)

        this.bindEvents()
        this.initTheme()
    }

    initTheme() {
        const getThemeToInit = this.getInitialTheme()

        if (getThemeToInit === this.stateClasses.themeLight) {
            this.circle.classList.add(this.stateClasses.isOn)
        }

        this.setInitialTheme(getThemeToInit)
        this.eventLoop()
    }

    getInitialTheme() {
        const themeCheck = localStorage.getItem('theme') === this.stateClasses.themeLight
            ? this.stateClasses.themeLight
            : this.stateClasses.themeDark

        return themeCheck
    }

    setInitialTheme(theme) {
        document.body.classList.toggle(
            this.stateClasses.isTheme, theme === this.stateClasses.themeLight
            ? true
            : false
        )
    }

    onThemeButtonCLick = () => {
        this.circle.classList.toggle(this.stateClasses.isOn)

        const themeStart = this.getInitialTheme()

        const themeSwitchNow = themeStart === this.stateClasses.themeLight 
            ? this.stateClasses.themeDark
            : this.stateClasses.themeLight

        localStorage.setItem(
            'theme', themeSwitchNow
        )

        this.setInitialTheme(themeSwitchNow)
        this.eventLoop()

        const themeToSwitchColorIcon = this.getInitialTheme()
        const parentList = document.querySelectorAll(this.selectorsSecond.icon)
        let color = null

        if (themeToSwitchColorIcon === this.stateClasses.themeLight) {
            color = false
            this.saveSvgColor(parentList, color)
        } else {
            this.saveSvgColor(parentList)
        }
    }

    bindEvents() {
        this.themeSwitcher.addEventListener('click', this.onThemeButtonCLick)
    }
    
}

class ThemeSwitcherCollection {
    constructor() {
        this.init()
    }

    init() {
        document.querySelectorAll(rootSelector).forEach((themeSelector) => {
            new ThemeSwitcher(themeSelector)
        })
    }
}

export default ThemeSwitcherCollection