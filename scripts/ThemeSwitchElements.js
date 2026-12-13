import rem from './toPixRem.js';

class ThemeSwitchElements {

    selectorsSecond = {
        icon: '[data-js-icon]',
    }

    stateElements = {
        isParagraph: 'is-paragraph',
        isLink: 'is-link',
        isButton: 'is-button',
        isBlock: 'is-block',
        Gradient: 'gradient',
        isImage: 'image',
    }

    stateClassesElements = {
        isIcon: 'is-icon',
        isDark: 'is-dark',
        isGradient: 'is-gradient',
        isImage: 'is-image',
        isBackColorWhiteToBlack: 'is-white-black',
        isBackColorDarkToWhite: 'is-dark-white',
        isBackColorDarkToMilk: 'is-dark-milk',
        isBackColorGrayToMilk: 'is-gray-milk'
    }

    constructor() {
        if (this.constructor === ThemeSwitchElements) {
            throw new Error('Нельзя создавать экземпляр абстрактного класса!') //отменяет выполнение функции (конструктора)
        }
    }
    
    switchStaticColorElement = (element) => {
        const colorGray = '#6B6B6B'
        const colorMilk = '#F4F4F4'

        if (element.classList.contains(this.stateElements.isParagraph)) {
            const getTheme = this.getInitialTheme()

            const switchColor = getTheme === this.stateClasses.themeDark 
                ? colorMilk 
                : colorGray

            if (element.classList.contains(this.stateClassesElements.isDark) && getTheme === this.stateClasses.themeLight) {
                element.style.color = 'black'
            } else {
                element.style.color = switchColor
            }
        } else if (element.classList.contains(this.stateElements.isLink) 
            && !element.classList.contains(this.stateElements.isParagraph)) {
                const getTheme = this.getInitialTheme()

                const switchBackColor = getTheme === this.stateClasses.themeDark 
                ? colorGray
                : colorMilk

                const switchIconColor = getTheme === this.stateClasses.themeDark 
                ? '#FFFFFF'
                : colorGray


                element.style.color = switchIconColor
                element.style.backgroundColor = switchBackColor
            }
        else if (element.classList.contains(this.stateElements.isButton)) {
            const getTheme = this.getInitialTheme()

            const switchButtonStyle = getTheme === this.stateClasses.themeDark 
                ? element.classList.remove(this.stateClassesElements.isIcon)
                : element.classList.add(this.stateClassesElements.isIcon)

        } else if (element.classList.contains(this.stateElements.isBlock)) {

            const blocksElements = [...document.getElementsByClassName(this.stateElements.isBlock)]
            const getTheme = this.getInitialTheme()

            blocksElements.forEach((blockElement) => {
                if (blockElement.classList.contains(this.stateClassesElements.isBackColorWhiteToBlack)) {
            
                    const circleElement = getTheme === this.stateClasses.themeLight
                    ? 'black' : 'white'

                    blockElement.style.backgroundColor = circleElement
                    if (blockElement.firstElementChild?.matches('svg')) {
                        blockElement.firstElementChild.firstElementChild.style.fill = 
                            getTheme === this.stateClasses.themeLight
                                ? 'white'
                                : 'black'
                    }

                } else if (blockElement.classList.contains(this.stateClassesElements.isBackColorDarkToWhite)) {
                    const squareElement = getTheme === this.stateClasses.themeLight
                    ? 'white' : '#1F1F1F'

                    blockElement.style.backgroundColor = squareElement

                    if (getTheme === this.stateClasses.themeLight) {
                        blockElement.style.boxShadow = `0 0 ${rem(100)}rem ${rem(20)}rem var(--milk-white)`
                    } else {
                        blockElement.style.boxShadow = 'none'
                    }
                } else if (blockElement.classList.contains(this.stateClassesElements.isBackColorDarkToMilk)) {
                    const backgroundElement = getTheme === this.stateClasses.themeLight
                    ? '#F4F4F4' : '#1F1F1F'

                    blockElement.style.backgroundColor = backgroundElement
                } else if (blockElement.classList.contains(this.stateClassesElements.isBackColorGrayToMilk)) {
                    const backgroundGrayElement = getTheme === this.stateClasses.themeLight
                    ? '#F4F4F4' : '#6B6B6B'

                    blockElement.style.backgroundColor = backgroundGrayElement
                }
            })
        } else if (element.classList.contains(this.stateElements.Gradient)) {
            const getTheme = this.getInitialTheme()

            const switchColor = getTheme === this.stateClasses.themeLight
                ? element.classList.add(this.stateClassesElements.isGradient)
                : element.classList.remove(this.stateClassesElements.isGradient)
        } else if (element.classList.contains(this.stateElements.isImage)) {
            const getTheme = this.getInitialTheme()

            const switchImage = getTheme === this.stateClasses.themeLight 
                ? element.classList.add(this.stateClassesElements.isImage)
                : element.classList.remove(this.stateClassesElements.isImage)
        }
    }

    saveSvgColor(parentList, color=true) {
        parentList.forEach((parentElement) => {
            parentElement.querySelectorAll('svg').forEach((svgElement, index) => {
                if (index === 2) {
                    return
                }
                svgElement.firstElementChild.style.fill = color ? 'white' : 'black'
            })
        }) 
    }

    switchElementColorToHover(target) {
        const checkLinkHover = target.classList.contains(this.stateElements.isLink) 
                && target.classList.contains(this.stateElements.isParagraph)
        const checkIconHover = target.closest(this.selectorsSecond.icon)

        if (checkLinkHover) {
            target.style.color = '#FF7795'

        } else if (checkIconHover) {
            checkIconHover.querySelectorAll('svg').forEach((svgElement, index) => {
                if (index === 2) {
                    svgElement.firstElementChild.style.fill = '#48FE9C'
                    return
                }
                svgElement.firstElementChild.style.fill = '#6E56FF'
            })
        } 

        if (checkLinkHover) {
            return 'link-hover'
        } else if (checkIconHover) {
            return 'icon-hover'
        }
    }   

    hoverEffect = (event) => {
        const { target } = event

        this.switchElementColorToHover(target)
    }

    blurEffect = (event) => {
        const { target } = event
        
        const getTheme = this.getInitialTheme()
        const hoverElement = this.switchElementColorToHover(target)

        if (getTheme === this.stateClasses.themeLight) {
    
            if (hoverElement === 'link-hover') {
                if (target.classList.contains(this.stateClassesElements.isDark)) {
                    target.style.color = 'black'
                } else {
                    target.style.color = '#6B6B6B'
                }
            } else if (hoverElement === 'icon-hover') {
                const parent = target.closest(this.selectorsSecond.icon)
                parent.querySelectorAll('svg').forEach((svgElement, index) => {
                    if (index === 2) {
                        svgElement.firstElementChild.style.fill = '#FF7795'
                        return
                    }
                    svgElement.firstElementChild.style.fill = '#000000'
                })
            }
        } else {
            if (hoverElement === 'link-hover') {
                target.style.color = '#FFFFFF'
            } else if (hoverElement === 'icon-hover') {
                const parent = target.closest(this.selectorsSecond.icon)
                parent.querySelectorAll('svg').forEach((svgElement, index) => {
                    if (index === 2) {
                        svgElement.firstElementChild.style.fill = '#FF7795'
                        return
                    }
                    svgElement.firstElementChild.style.fill = '#FFFFFF'
                })
            }
        }
    }

    eventLink() {
        document.addEventListener('pointerover', this.hoverEffect)
        document.addEventListener('pointerout', this.blurEffect)
    }

    eventLoop() {
        this.eventLink()

        Object.values(this.stateElements).forEach((element) => {
            const list = [ ...document.getElementsByClassName(element) ]
                .forEach((htmlElement) => this.switchStaticColorElement(htmlElement))
        })
    }
}

export default ThemeSwitchElements

