import { getNeighborGridPositions } from "../hexagon_grid/grid_constructor.js"
import { convertUpgradeDataToGridTileData } from "../hexagon_tile/tile_togrid_converter.js"

export function getUpgradeOnPosition(upgrades, position) {
    for (const upgrade of upgrades) {
        const upgradePosition = upgrade.position

        if (upgradePosition.x !== position.x || upgradePosition.y !== position.y) continue

        return upgrade
    }

    return null
}

function getNeighborUpgrades(upgrades, position) {
    let neighborUpgrades = []

    const neighborUpgradePositions = getNeighborGridPositions(position.x, position.y)

    for (const neighborUpgradePosition of neighborUpgradePositions) {
        const neighborUpgrade = getUpgradeOnPosition(upgrades, neighborUpgradePosition)

        if (!neighborUpgrade) continue

        neighborUpgrades.push(neighborUpgrade)
    }

    return neighborUpgrades
}

function isAlreadyAdded(upgradesToRender, upgrade) {
    for (const upgradeToRender of upgradesToRender) {
        const _upgrade = upgradeToRender.upgrade

        if (_upgrade !== upgrade) continue

        return true
    }

    return false
}

export function getUpgradesDataToRender(upgrades, rootUpgrade) {
    let upgradesToRender = []

    for (const upgrade of upgrades) {
        const owned = upgrade.owned

        if (owned) {
            const upgradeData = {
                upgrade: upgrade,
                isKnown: true
            }

            upgradesToRender.push(upgradeData)

            continue
        }

        const position = upgrade.position
        const neighborUpgrades = getNeighborUpgrades(upgrades, position)

        for (const neighborUpgrade of neighborUpgrades) {
            if (!neighborUpgrade.owned) continue

            const upgradeData = {
                upgrade: upgrade,
                isKnown: true
            }

            upgradesToRender.push(upgradeData)

            break
        }
    }

    if (upgradesToRender.length === 0) {
        const upgradeData = {
            upgrade: rootUpgrade,
            isKnown: true
        }

        upgradesToRender.push(upgradeData)
    }

    let notKnownUpgradesToAdd = []

    for (const upgradeToRender of upgradesToRender) {
        const upgrade = upgradeToRender.upgrade
        const position = upgrade.position
        const neighborUpgrades = getNeighborUpgrades(upgrades, position)

        for (const neighborUpgrade of neighborUpgrades) {
            if (isAlreadyAdded(upgradesToRender, neighborUpgrade)) continue
            if (isAlreadyAdded(notKnownUpgradesToAdd, neighborUpgrade)) continue

            const upgradeData = {
                upgrade: neighborUpgrade,
                isKnown: false
            }

            notKnownUpgradesToAdd.push(upgradeData)
        }
    }

    for (const notKnownUpgrade of notKnownUpgradesToAdd) {
        upgradesToRender.push(notKnownUpgrade)
    }

    return upgradesToRender
}

export function getTileDataToRender(upgradesDataToRender, grid, upgradeTree) {
    let tiles = []

    for (const upgradeData of upgradesDataToRender) {
        const upgrade = upgradeData.upgrade
        const isKnown = upgradeData.isKnown
        let hasEnoughCurrency = false

        const currencyName = upgrade.currency
        const currencyValue = upgradeTree.getCurrencyValue(currencyName)
        
        if ((currencyValue || currencyValue === 0) && currencyValue >= upgrade.price) hasEnoughCurrency = true

        const tileData = convertUpgradeDataToGridTileData(upgrade, hasEnoughCurrency, grid, isKnown, upgradeTree)

        tiles.push(tileData)
    }

    let tilesData = {
        tiles: tiles
    }

    return tilesData
}