export class UpgradePage {
    constructor(name, upgrades, rootUpgrade) {
        this.setName(name)
        this.setUpgrades(upgrades)
        this.setRootUpgrade(rootUpgrade)
        this.setLookPosition({ x: 0, y: 0 })
        this.setScale(1)
    }

    setName(name) {
        this.name = name
    }

    setUpgrades(upgrades) {
        this.upgrades = upgrades
    }

    setRootUpgrade(upgrade) {
        this.rootUpgrade = upgrade
    }

    setLookPosition(position) {
        this.lookPosition = position
    }

    setScale(scale) {
        this.scale = scale
    }
}