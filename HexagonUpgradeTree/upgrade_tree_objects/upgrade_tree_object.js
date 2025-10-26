import { UpgradePage } from "./upgrade_page.js"
import { Upgrade, PageTraverserUpgrade } from "./upgrade.js"
import { UpgradeTreeData } from "../data/upgrade_tree_data.js"
import { constructGrid, renderGrid } from "../hexagon_grid/grid_constructor.js"
import { getUpgradesDataToRender, getTileDataToRender, getUpgradeOnPosition } from "../renderer/render_setup.js"

export class UpgradeTree {
    constructor(styleData, localStorageKey = null) {
        this.setStyle(styleData)

        this.pages = []
        this.rootPage = null

        this.data = {
            grid: null,
            currentPage: null,
            upgradeTreeData: null,
            stateChangeCallback: null,
            path: [],
            gridDrag: false,
            dragPosition: {
                x: 0,
                y: 0
            },
            dragCurrentPage: null,
            dragMoveHolder: null,
            pageChangeDebounce: false
        }

        this._createDefaultUpgradeTreeData(localStorageKey)
    }

    /**
     * Changes the style used for this upgrade tree
     * 
     * @param {object} styleData 
     */
    setStyle(styleData) {
        this.styleData = styleData
    }

    /**
     * Creates upgrade page for upgrade tree
     * 
     * @param {string} pageName 
     * @param {Array<Upgrade>} upgrades 
     * @param {Upgrade} rootUpgrade 
     */
    addUpgradePage(pageName, upgrades, rootUpgrade) {
        const upgradePage = new UpgradePage(pageName, upgrades, rootUpgrade)

        this.pages.push(upgradePage)

        this._saveState()
    }

    /**
     * Removes an upgrade page from upgrade tree by name
     * 
     * @param {string} pageName 
     */
    removeUpgradePage(pageName) {
        for (let i = 0; i < this.pages.length; i++) {
            const page = this.pages[i]

            if (page.name !== pageName) continue

            this.pages.splice(i, 1)

            break
        }

        this._saveState()
    }

    /**
     * Sets the default paeg for upgrade tree by name
     * 
     * @param {string} pageName 
     */
    setRootUpgradePage(pageName) {
        this.rootPage = pageName
    }

    /**
     * Shorthand for creating an Ugrade class instance
     * 
     * @param {string} upgradeName 
     * @param {string} upgradeDesc 
     * @param {string} upgradeImage 
     * @param {number} upgradePrice 
     * @param {string} upgradeCurrency 
     * @param {object} upgradePosition 
     * @param {string} upgradeBackgroundColor 
     * @param {string} upgradeTag 
     * @returns {Upgrade}
     */
    createUpgrade(upgradeName, upgradeDesc, upgradeImage, upgradePrice, upgradeCurrency, upgradePosition, upgradeBackgroundColor, upgradeTag) {
        const upgrade = new Upgrade(upgradeName, upgradeDesc, upgradeImage, upgradePrice, upgradeCurrency, upgradePosition, upgradeBackgroundColor, upgradeTag)

        return upgrade
    }

    /**
     * Shorthand for creating a TraverseUpgrade (used for changing pages)
     * 
     * @param {string} upgradeName 
     * @param {string} upgradeDesc 
     * @param {string} upgradeImage 
     * @param {number} upgradePrice 
     * @param {string} upgradeCurrency 
     * @param {object} upgradePosition 
     * @param {string} upgradeBackgroundColor 
     * @param {string} upgradeTraversLocation 
     * @param {string} upgradeTraverseDirection 
     * @param {string} upgradeTag 
     * @returns {PageTraverserUpgrade}
     */
    createTraverseUpgrade(upgradeName, upgradeDesc, upgradeImage, upgradePrice, upgradeCurrency, upgradePosition, upgradeBackgroundColor, upgradeTraversLocation, upgradeTraverseDirection, upgradeTag) {
        const traverseUpgrade = new PageTraverserUpgrade(upgradeName, upgradeDesc, upgradeImage, upgradePrice, upgradeCurrency, upgradePosition, upgradeBackgroundColor, upgradeTraversLocation, upgradeTraverseDirection, upgradeTag)

        return traverseUpgrade
    }

    /**
     * Gets all upgrade tree data. 
     * 
     *  data = {
     *      pages: array
     *  }
     * 
     *  Each page has pageData { name: string, upgradesData: array }
     * 
     *  Each upgrade has upgradeData { position: { x: number, y: number}, owned: bool }
     * 
     * @returns {object}
     */
    getUpgradeTreeData() {
        const data = this.data.upgradeTreeData.getData()

        return data
    }

    /**
     * Sets all upgrade tree data
     * 
     * @param {object} data 
     */
    setUpgradeTreeData(data) {
        this.data.upgradeTreeData.setData(data, this)

        this._render()
    }

    /**
     * Saves the upgrade tree data into local storage if localStorageKey is setted
     */
    saveData() {
        this.data.upgradeTreeData.saveData()
    }

    /**
     * Loads the upgrade tree data from local storage if localStorageKey is setted
     */
    loadData() {
        this.data.upgradeTreeData.loadData(this)

        this._render()
    }

    /**
     * Deletes the upgrade tree data from local storage if localStorageKey is setted and resets the upgrade tree to default
     */
    deleteData() {
        this.data.upgradeTreeData._setEmptyData()

        const localStorageKey = this.data.upgradeTreeData.localStorageKey

        if (!localStorageKey) return

        localStorage.removeItem(localStorageKey)

        for (const page of this.pages) {
            for (const upgrade of page.upgrades) {
                if (upgrade.owned) {
                    this._triggerUpgradeStateChangeCall(upgrade, "remove")
                }

                upgrade.owned = false
            }
        }

        if (this.pages.length > 0) {
            this.data.currentPage = this.pages[0].name
        }

        this._render()
    }

    /**
     * Sets the currencies that are used in upgrade tree
     * 
     * Each object in each category has key names as currency names and values as the values
     * 
     *  currencyProvider = {
        currency: object,
        currencyImages: object,
        currencyColors: object
        }
     * 
     * @param {object} currencyProvider 
     * 
     * 
     */
    setCurrencyProvider(currencyProvider) {
        const _currencyProvider = currencyProvider.currency
        const currencyImages = currencyProvider.currencyImages
        const currencyColors = currencyProvider.currencyColors

        this.currencyProvider = _currencyProvider
        this.currencyImages = currencyImages
        this.currencyColors = currencyColors
    }

    /**
     * Gets the value of currency by name
     * 
     * @param {string} currencyName 
     * @returns {number}
     */
    getCurrencyValue(currencyName) {
        if (!this.currencyProvider) return null

        const currencyValue = this.currencyProvider[currencyName]

        return currencyValue
    }

    /**
     * Sets the value of a currency by name
     * 
     * @param {string} currencyName 
     * @param {number} currencyValue 
     */
    setCurrencyValue(currencyName, currencyValue) {
        if (!this.currencyProvider) return

        const isCurrency = this.currencyProvider[currencyName]

        if (!isCurrency && isCurrency !== 0) return

        this.currencyProvider[currencyName] = currencyValue
    }

    /**
     * Gets all upgrades that are owned in specific page by name
     * 
     * @param {string} pageName 
     * @returns {Array<Object>}
     */
    getOwnedUpgrades(pageName) {
        const page = this._getPage(pageName)

        if (!page) return null

        let ownedUpgrades = []

        for (const upgrade of page.upgrades) {
            if (!upgrade.owned) continue

            if (upgrade.traverseDirection && upgrade.traverseDirection === "out") continue

            ownedUpgrades.push(upgrade)
        }

        return ownedUpgrades
    }

    /**
     * Opens the upgrade tree
     */
    openUpgradeTree() {
        if (!this.data.grid) return

        this.data.grid.style.display = "block"

        const animParamsEnter = {
            type: "on-page-enable"
        }

        this._render(animParamsEnter)
    }

    /**
     * Closes the upgrade tree
     */
    closeUpgradeTree() {
        if (!this.data.grid) return

        this.data.grid.style.display = "none"
    }

    /**
     * Sets the function that is called after upgrade state change (purchase, load, remove)
     * 
     * Use this to handle actions when upgrades are purchased, loaded and removed
     * 
     * @param {func} callbackFunction 
     */
    setUpgradeStateChangeCallback(callbackFunction) {
        this.data.stateChangeCallback = callbackFunction
    }

    _createDefaultUpgradeTreeData(localStorageKey) {
        const upgradeTreeData = new UpgradeTreeData(localStorageKey)

        this.data.upgradeTreeData = upgradeTreeData
    }

    _createGrid() {
        function removeGrid() {
            this.data.grid.remove()
        }

        if (this.data.grid) {
            removeGrid()
        }

        const grid = constructGrid()
        grid.style.display = "none"

        document.body.append(grid)

        grid.addEventListener("mousedown", (e) => { this._mouseDown(e, this) })
        grid.addEventListener("mousemove", (e) => { this._mouseMove(e, this) })
        grid.addEventListener("mouseout", () => { this._mouseOut(this) })
        grid.addEventListener("mouseup", () => { this._mouseUp(this) })
        grid.addEventListener("wheel", (e) => { this._mouseWheel(e, this) })

        this.data.grid = grid
    }

    _getRootPage() {
        this.data.currentPage = this.rootPage
    }

    _getPage(pageName) {
        for (const page of this.pages) {
            if (page.name !== pageName) continue

            return page
        }

        return null
    }

    _getCurrentPageUpgradesData() {
        if (!this.data.currentPage) {
            this._getRootPage()
        }

        const page = this._getPage(this.data.currentPage)

        if (!page) return []

        const upgradesData = {
            upgrades: page.upgrades,
            rootUpgrade: page.rootUpgrade
        }

        return upgradesData
    }

    _saveState() {
        this.data.upgradeTreeData.setDataFromUpgradeTree(this)
    }

    _triggerUpgradeStateChangeCall(upgrade, state) {
        if (!this.data.stateChangeCallback) return
        
        this.data.stateChangeCallback(upgrade, state)
    }

    _onUpgradeNotEnoughCurrency(tileData) {
        
        
    }

    _onUpgradeActionTrigger(tileData) {
        if (tileData.owned) return

        if (!tileData.enoughCurrency) {
            this._onUpgradeNotEnoughCurrency(tileData)

            return
        }

        const position = tileData.position
        const upgrades = this._getCurrentPageUpgradesData()
        const upgrade = getUpgradeOnPosition(upgrades.upgrades, position)

        if (!upgrade) return

        const price = upgrade.price
        const currencyName = upgrade.currency
        
        const currencyValue = this.getCurrencyValue(currencyName)

        if (!currencyValue && currencyValue !== 0) return

        this.setCurrencyValue(currencyName, currencyValue - price)
        
        upgrade.owned = true

        this._triggerUpgradeStateChangeCall(upgrade, "purchase")

        this._saveState()

        const animParams = {
            upgradePosition: position,
            type: "buy-animation"
        }

        this._render(animParams)
    }

    _traverseStepBack() {
        if (this.data.pageChangeDebounce) return
        if (this.data.path.length === 0) return

        this.data.pageChangeDebounce = true

        const animParamsExit = {
            type: "on-page-disable"
        }

        this._render(animParamsExit)

        this.data.path.splice(this.data.path.length - 1, 1)

        if (this.data.path.length > 0) {
            this.data.currentPage = this.data.path[this.data.path.length - 1]
        }
        else {
            this.data.currentPage = "root"
        }

        const page = this._getPage(this.data.currentPage)

        page.lookPosition.x = 0
        page.lookPosition.y = 0
        page.scale = 1

        setTimeout(() => {
            const animParamsEnter = {
                type: "on-page-enable"
            }

            this._render(animParamsEnter)

            this.data.pageChangeDebounce = false
        }, 180)
    }

    _onTraverseUpgradeClick(tileData) {
        if (this.data.pageChangeDebounce) return

        this.data.pageChangeDebounce = true

        const direction = tileData.traverseDirection

        if (direction === "out" && this.data.path.length === 0) return
        
        const location = tileData.traverseLocation

        const animParamsExit = {
            type: "on-page-disable"
        }

        this._render(animParamsExit)

        if (direction === "in") {
            this.data.path.push(location)
            this.data.currentPage = location

            const page = this._getPage(location)

            page.lookPosition.x = 0
            page.lookPosition.y = 0
            page.scale = 1
        }
        else {
            let prevLocation

            if (this.data.path.length > 1) {
                prevLocation = this.data.path[this.data.path.length - 2]
            }
            else {
                prevLocation = "root"
            }

            if (prevLocation !== location) {
                console.error("Traverse upgrade with 'out' direction can not traverse to location that it did not traverse from: " + this.data.path[this.data.path.length - 1] + " --> " + location)

                return
            }

            this.data.path.splice(this.data.path.length - 1, 1)
            this.data.currentPage = location

            const page = this._getPage(location)

            page.lookPosition.x = 0
            page.lookPosition.y = 0
            page.scale = 1
        }

        setTimeout(() => {
            const animParamsEnter = {
                type: "on-page-enable"
            }

            this._render(animParamsEnter)

            this.data.pageChangeDebounce = false
        }, 180)
    }

    _mouseDown(event, self) {
        if (!self.data.grid) return
        if (self.data.grid.style.display === "none") return
        
        self.data.dragPosition.x = event.clientX
        self.data.dragPosition.y = event.clientY

        self.data.dragCurrentPage = self._getPage(self.data.currentPage)

        self.data.gridDrag = true
    }

    _mouseMove(event, self) {
        if (!self.data.gridDrag) return
        if (!self.data.dragCurrentPage) return

        const diffX = event.clientX - self.data.dragPosition.x
        const diffY = event.clientY - self.data.dragPosition.y

        self.data.dragPosition.x = event.clientX
        self.data.dragPosition.y = event.clientY

        self.data.dragCurrentPage.lookPosition.x += diffX
        self.data.dragCurrentPage.lookPosition.y += diffY

        self._applyGridMovement(self.data.dragCurrentPage.lookPosition, self.data.dragCurrentPage.scale)
    }

    _mouseOut(self) {
        self.data.gridDrag = false
    }

    _mouseUp(self) {
        self.data.gridDrag = false
    }

    _mouseWheel(event, self) {
        if (!self.data.dragMoveHolder) return

        event.preventDefault()

        const delta = event.deltaY > 0 ? -0.1 : 0.1

        const currentPage = self._getPage(self.data.currentPage)

        const oldScale = currentPage.scale

        currentPage.scale += delta
        currentPage.scale = Math.min(5, Math.max(0.5, currentPage.scale))

        const currentPageRect = self.data.dragMoveHolder.getBoundingClientRect()

        const mouseX = event.clientX - currentPageRect.left
        const mouseY = event.clientY - currentPageRect.top

        currentPage.lookPosition.x -= mouseX * (currentPage.scale / oldScale - 1)
        currentPage.lookPosition.y -= mouseY * (currentPage.scale / oldScale - 1)

        self._applyGridMovement(currentPage.lookPosition, currentPage.scale)
    }

    _applyGridMovement(position, scale) {
        if (!this.data.dragMoveHolder) return

        this.data.dragMoveHolder.style.transform = `translate(${position.x}px, ${position.y}px) scale(${scale})`
    }

    _render(optParams) {
        if (!this.data.grid) {
            this._createGrid()
        }

        const upgrades = this._getCurrentPageUpgradesData()
        const upgradesDataToRender = getUpgradesDataToRender(upgrades.upgrades, upgrades.rootUpgrade)
        const tilesDataToRender = getTileDataToRender(upgradesDataToRender, this.data.grid, this)

        const moveHolder = renderGrid(this.data.grid, tilesDataToRender, this.styleData, this, optParams)

        this.data.dragMoveHolder = moveHolder

        const currentPage = this._getPage(this.data.currentPage)

        this._applyGridMovement(currentPage.lookPosition, currentPage.scale)
    }
}