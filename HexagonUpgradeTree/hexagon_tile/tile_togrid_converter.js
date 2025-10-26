import { getNumberAbbreviation } from "../utils/abbreviation.js"

export function convertUpgradeDataToGridTileData(upgrade, hasEnoughCurrency, grid, isKnown, upgradeTree) {
    const upgradeCurrencyName = upgrade.currency
    let currencyImage = ""
    let currencyColor = "white"

    if (upgradeTree.currencyImages) {
        currencyImage = upgradeTree.currencyImages[upgradeCurrencyName]
        currencyColor = upgradeTree.currencyColors[upgradeCurrencyName]

        if (!currencyImage) currencyImage = ""
        if (!currencyColor) currencyColor = "white"
    }

    const tileData = {
        tileBackgroundColor: upgrade.backgroundColor,
        tileText: upgrade.name,
        tileDesc: upgrade.desc,
        tileImage: upgrade.image,
        tilePriceText: getNumberAbbreviation(upgrade.price),
        tileCurrencyImage: currencyImage,
        tileCurrencyColor: currencyColor,
        owned: upgrade.owned,
        enoughCurrency: hasEnoughCurrency,
        parent: grid,
        position: upgrade.position,
        isKnown: isKnown
    }

    if (upgrade.traverseLocation) {
        tileData.traverseLocation = upgrade.traverseLocation
        tileData.traverseDirection = upgrade.traverseDirection
    }

    return tileData
}