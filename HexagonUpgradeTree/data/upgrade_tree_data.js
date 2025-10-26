export class UpgradeTreeData {
    constructor(localStorageKey) {
        this.localStorageKey = localStorageKey

        this._setEmptyData()
    }

    setData(data, upgradeTree) {
        if (!data) return

        this.data = data

        this._setUpgradeTree(upgradeTree)
    }

    setDataFromUpgradeTree(upgradeTree) {
        this._setEmptyData()

        const pages = upgradeTree.pages

        for (const page of pages) {
            const pageName = page.name
            const pageUpgrades = page.upgrades

            const pageData = this._createPageData(pageName, pageUpgrades)

            this.data.pages.push(pageData)
        }
    }

    getData() {
        return this.data
    }

    saveData() {
        if (!this.localStorageKey) {
            console.warn("Can not save upgrade tree data: localStorageKey is missing")

            return
        }

        if (typeof(this.localStorageKey) !== "string") {
            console.warn("Can not save upgrade tree data: localStorageKey has to be a string")

            return
        }

        const data = this.getData()
        const jsonString = JSON.stringify(data)

        localStorage.setItem(this.localStorageKey, jsonString)
    }

    loadData(upgradeTree) {
        if (!this.localStorageKey) {
            console.warn("Can not save upgrade tree data: localStorageKey is missing")

            return
        }

        if (typeof(this.localStorageKey) !== "string") {
            console.warn("Can not save upgrade tree data: localStorageKey has to be a string")

            return
        }

        const jsonString = localStorage.getItem(this.localStorageKey)

        if (!jsonString) {
            this.setDataFromUpgradeTree(upgradeTree)

            return
        }

        const data = JSON.parse(jsonString)

        this.setData(data, upgradeTree)
    }

    _createUpgradeData(upgrade) {
        const upgradeData = {
            position: upgrade.position,
            owned: upgrade.owned
        }

        return upgradeData
    }

    _createPageData(pageName, upgrades) {
        const pageData = {
            name: pageName,
            upgradesData: []
        }

        let upgradesData = []

        for (const upgrade of upgrades) {
            const upgradeData = this._createUpgradeData(upgrade)

            upgradesData.push(upgradeData)
        }

        pageData.upgradesData = upgradesData

        this.data.pages.push(pageData)
    }

    _setEmptyData() {
        this.data = {
            pages: []
        }
    }

    _getPageFromUpgradeTree(upgradeTree, pageName) {
        for (const page of upgradeTree.pages) {
            const name = page.name

            if (name !== pageName) continue

            return page
        }

        return null
    }

    _getUpgradeFromUpgradeTreePage(upgradeTreePage, upgradePosition) {
        for (const upgradeData of upgradeTreePage.upgrades) {
            const position = upgradeData.position

            if (position.x !== upgradePosition.x || position.y !== upgradePosition.y) continue

            return upgradeData
        }

        return null
    }

    _setUpgradeTree(upgradeTree) {
        for (const page of this.data.pages) {
            if (!page) continue

            const pageName = page.name
            const upgradesData = page.upgradesData

            const upgradeTreePage = this._getPageFromUpgradeTree(upgradeTree, pageName)

            if (!upgradeTreePage) continue

            for (const upgrade of upgradesData) {
                const position = upgrade.position

                const upgradeTreeUpgrade = this._getUpgradeFromUpgradeTreePage(upgradeTreePage, position)

                if (!upgradeTreeUpgrade) continue

                upgradeTreeUpgrade.owned = upgrade.owned

                if (upgrade.owned) {
                    upgradeTree._triggerUpgradeStateChangeCall(upgrade, "load")
                }
            }
        }
    }
}