import { constructTile, constructUnknownTile } from "../hexagon_tile/tile_constructor.js"
import { getNumberAbbreviation } from "../utils/abbreviation.js"

export function constructGrid() {
    const grid = document.createElement("div")

    styleGrid(grid)

    return grid
}

function styleGrid(element) {
    element.style.position = "absolute"
    element.style.left = "0"
    element.style.top = "0"
    element.style.width = "100%"
    element.style.height = "100%"
    element.style.backgroundColor = "rgb(22, 22, 22)"
    element.style.overflow = "hidden"
}

function constructCompletionText(grid, upgradesCompleted, totalUpgrades) {
    const completionText = document.createElement("p")
    const completionTextOverwrite = document.createElement("p")

    grid.append(completionText)
    grid.append(completionTextOverwrite)

    completionText.textContent = `${upgradesCompleted}/${totalUpgrades} Completed!`
    completionTextOverwrite.textContent = completionText.textContent

    completionText.style.position = "absolute"
    completionText.style.left = "50%"
    completionText.style.bottom = "5%"
    completionText.style.translate = "-50%"
    completionText.style.fontSize = "2rem"
    completionText.style.webkitTextStroke = "7px black"
    completionText.style.textStroke = "7px black"
    completionText.style.fontFamily = "Fredoka"
    completionText.style.fontWeight = "700"
    completionText.style.pointerEvents = "none"
    completionText.style.userSelect = "none"

    completionTextOverwrite.style.position = "absolute"
    completionTextOverwrite.style.left = "50%"
    completionTextOverwrite.style.bottom = "5%"
    completionTextOverwrite.style.translate = "-50%"
    completionTextOverwrite.style.fontSize = "2rem"
    completionTextOverwrite.style.color = "white"
    completionTextOverwrite.style.fontFamily = "Fredoka"
    completionTextOverwrite.style.fontWeight = "700"
    completionTextOverwrite.style.pointerEvents = "none"
    completionTextOverwrite.style.userSelect = "none"
}

function constructUpgradeHolder(moveHolder) {
    const upgradeHolder = document.createElement("div")
    upgradeHolder.style.width = "100%"
    upgradeHolder.style.height = "100%"
    upgradeHolder.style.position = "absolute"
    upgradeHolder.style.left = "0"
    upgradeHolder.style.top = "0"
    upgradeHolder.style.scale = "1.5"

    moveHolder.append(upgradeHolder)

    return upgradeHolder
}

function constructMoveHolder(grid) {
    const moveHolder = document.createElement("div")
    moveHolder.style.width = "100%"
    moveHolder.style.height = "100%"
    moveHolder.style.position = "absolute"
    moveHolder.style.left = "0"
    moveHolder.style.top = "0"
    moveHolder.style.transformOrigin = "0 0"

    grid.append(moveHolder)

    return moveHolder
}

function constructExitButton(buttonsHolder, grid, upgradeTree) {
    const buttonMain = document.createElement("div")
    buttonMain.style.width = "125px"
    buttonMain.style.height = "80%"
    buttonMain.style.backgroundColor = "rgba(219, 49, 49, 1)"
    buttonMain.style.borderRadius = "15px"
    buttonMain.style.border = "2px solid rgba(128, 0, 0, 1)"
    buttonMain.style.cursor = "pointer"
    buttonMain.style.transition = "all 0.15s"
    buttonMain.style.scale = "1"

    buttonMain.addEventListener("mouseenter", () => {
        buttonMain.style.scale = "1.05"
    })
    buttonMain.addEventListener("mouseleave", () => {
        buttonMain.style.scale = "1"
    })
    buttonMain.addEventListener("mousedown", () => {
        buttonMain.style.scale = "0.95"
    })
    buttonMain.addEventListener("mouseup", () => {
        buttonMain.style.scale = "1.05"
    })

    const buttonText = document.createElement("p")
    const buttonTextOverwrite = document.createElement("p")

    buttonMain.append(buttonText)
    buttonMain.append(buttonTextOverwrite)

    buttonText.textContent = "Exit"
    buttonTextOverwrite.textContent = "Exit"

    buttonText.style.position = "absolute"
    buttonText.style.width = "100%"
    buttonText.style.height = "100%"
    buttonText.style.top = "0"
    buttonText.style.left = "0"
    buttonText.style.display = "flex"
    buttonText.style.justifyContent = "center"
    buttonText.style.alignItems = "center"
    buttonText.style.margin = "0"
    buttonText.style.fontSize = "1.75rem"
    buttonText.style.fontFamily = "Fredoka"
    buttonText.style.fontWeight = "700"
    buttonText.style.webkitTextStroke = "5px black"
    buttonText.style.textStroke = "5px black"
    buttonText.style.pointerEvents = "none"
    buttonText.style.userSelect = "none"

    buttonTextOverwrite.style.position = "absolute"
    buttonTextOverwrite.style.width = "100%"
    buttonTextOverwrite.style.height = "100%"
    buttonTextOverwrite.style.top = "0"
    buttonTextOverwrite.style.left = "0"
    buttonTextOverwrite.style.display = "flex"
    buttonTextOverwrite.style.justifyContent = "center"
    buttonTextOverwrite.style.alignItems = "center"
    buttonTextOverwrite.style.margin = "0"
    buttonTextOverwrite.style.fontSize = "1.75rem"
    buttonTextOverwrite.style.fontFamily = "Fredoka"
    buttonTextOverwrite.style.fontWeight = "700"
    buttonTextOverwrite.style.color = "white"
    buttonTextOverwrite.style.pointerEvents = "none"
    buttonTextOverwrite.style.userSelect = "none"

    buttonMain.addEventListener("click", () => {
        upgradeTree.closeUpgradeTree()
    })

    buttonsHolder.append(buttonMain)
}

function constructBackButton(buttonsHolder, upgradeTree) {
    const buttonMain = document.createElement("div")
    buttonMain.style.width = "125px"
    buttonMain.style.height = "80%"
    buttonMain.style.backgroundColor = "rgba(71, 142, 236, 1)"
    buttonMain.style.borderRadius = "15px"
    buttonMain.style.border = "2px solid rgba(40, 83, 202, 1)"
    buttonMain.style.cursor = "pointer"
    buttonMain.style.transition = "all 0.15s"
    buttonMain.style.scale = "1"

    buttonMain.addEventListener("mouseenter", () => {
        buttonMain.style.scale = "1.05"
    })
    buttonMain.addEventListener("mouseleave", () => {
        buttonMain.style.scale = "1"
    })
    buttonMain.addEventListener("mousedown", () => {
        buttonMain.style.scale = "0.95"
    })
    buttonMain.addEventListener("mouseup", () => {
        buttonMain.style.scale = "1.05"
    })

    const buttonText = document.createElement("p")
    const buttonTextOverwrite = document.createElement("p")

    buttonMain.append(buttonText)
    buttonMain.append(buttonTextOverwrite)

    buttonText.textContent = "Back"
    buttonTextOverwrite.textContent = "Back"

    buttonText.style.position = "absolute"
    buttonText.style.width = "100%"
    buttonText.style.height = "100%"
    buttonText.style.top = "0"
    buttonText.style.left = "0"
    buttonText.style.display = "flex"
    buttonText.style.justifyContent = "center"
    buttonText.style.alignItems = "center"
    buttonText.style.margin = "0"
    buttonText.style.fontSize = "1.75rem"
    buttonText.style.fontFamily = "Fredoka"
    buttonText.style.fontWeight = "700"
    buttonText.style.webkitTextStroke = "5px black"
    buttonText.style.textStroke = "5px black"
    buttonText.style.pointerEvents = "none"
    buttonText.style.userSelect = "none"

    buttonTextOverwrite.style.position = "absolute"
    buttonTextOverwrite.style.width = "100%"
    buttonTextOverwrite.style.height = "100%"
    buttonTextOverwrite.style.top = "0"
    buttonTextOverwrite.style.left = "0"
    buttonTextOverwrite.style.display = "flex"
    buttonTextOverwrite.style.justifyContent = "center"
    buttonTextOverwrite.style.alignItems = "center"
    buttonTextOverwrite.style.margin = "0"
    buttonTextOverwrite.style.fontSize = "1.75rem"
    buttonTextOverwrite.style.fontFamily = "Fredoka"
    buttonTextOverwrite.style.fontWeight = "700"
    buttonTextOverwrite.style.color = "white"
    buttonTextOverwrite.style.pointerEvents = "none"
    buttonTextOverwrite.style.userSelect = "none"

    buttonMain.addEventListener("click", () => {
        upgradeTree._traverseStepBack()
    })
    
    buttonsHolder.append(buttonMain)
}

function constructButtons(grid, upgradeTree) {
    const buttonsHolder = document.createElement("div")
    buttonsHolder.style.position = "absolute"
    buttonsHolder.style.left = "50%"
    buttonsHolder.style.bottom = "1.5%"
    buttonsHolder.style.translate = "-50%"
    buttonsHolder.style.height = "6%"
    buttonsHolder.style.width = "100%"
    buttonsHolder.style.display = "flex"
    buttonsHolder.style.justifyContent = "center"
    buttonsHolder.style.alignItems = "center"
    buttonsHolder.style.gap = "20px"

    constructExitButton(buttonsHolder, grid, upgradeTree)

    if (upgradeTree.data.path.length > 0) {
        constructBackButton(buttonsHolder, upgradeTree)
    }

    grid.append(buttonsHolder)
}

function constructCurrency(currencyHolder, currencyName, upgradeTree) {
    const currency = document.createElement("div")
    currency.style.width = "100%"
    currency.style.height = "60px"
    currency.style.position = "relative"

    let currencyImageURL = upgradeTree.currencyImages[currencyName]
    if (!currencyImageURL) currencyImageURL = ""

    const currencyImage = document.createElement("img")
    currencyImage.setAttribute("src", currencyImageURL)
    currencyImage.style.height = "100%"

    currency.append(currencyImage)

    const currencyText = document.createElement("p")
    const currencyTextOverwrite = document.createElement("p")

    let valueString = getNumberAbbreviation(upgradeTree.currencyProvider[currencyName])

    currencyText.textContent = valueString
    currencyTextOverwrite.textContent = valueString

    currencyText.style.margin = "0"
    currencyText.style.position = "absolute"
    currencyText.style.left = "70px"
    currencyText.style.top = "50%"
    currencyText.style.height = "50px"
    currencyText.style.translate = "0 -50%"
    currencyText.style.fontSize = "1.75rem"
    currencyText.style.fontFamily = "Fredoka"
    currencyText.style.fontWeight = "700"
    currencyText.style.display = "flex"
    currencyText.style.justifyContent = "left"
    currencyText.style.alignItems = "center"
    currencyText.style.webkitTextStroke = "5px black"
    currencyText.style.textStroke = "5px black"

    currencyTextOverwrite.style.margin = "0"
    currencyTextOverwrite.style.position = "absolute"
    currencyTextOverwrite.style.left = "70px"
    currencyTextOverwrite.style.top = "50%"
    currencyTextOverwrite.style.height = "50px"
    currencyTextOverwrite.style.translate = "0 -50%"
    currencyTextOverwrite.style.fontSize = "1.75rem"
    currencyTextOverwrite.style.fontFamily = "Fredoka"
    currencyTextOverwrite.style.fontWeight = "700"
    currencyTextOverwrite.style.display = "flex"
    currencyTextOverwrite.style.justifyContent = "left"
    currencyTextOverwrite.style.alignItems = "center"
    currencyTextOverwrite.style.color = "white"

    if (upgradeTree.currencyColors) {
        let color = upgradeTree.currencyColors[currencyName]

        if (color) {
            currencyTextOverwrite.style.color = color
        }
    }

    currency.append(currencyText)
    currency.append(currencyTextOverwrite)

    currencyHolder.append(currency)
}

function constructCurrencies(grid, upgradeTree) {
    const currencyHolder = document.createElement("div")
    currencyHolder.style.width = "20%"
    currencyHolder.style.height = "100%"
    currencyHolder.style.position = "absolute"
    currencyHolder.style.left = "1%"
    currencyHolder.style.top = "0"
    currencyHolder.style.pointerEvents = "none"
    currencyHolder.style.userSelect = "none"
    currencyHolder.style.display = "flex"
    currencyHolder.style.flexDirection = "column"
    currencyHolder.style.justifyContent = "center"

    for (const currencyName in upgradeTree.currencyProvider) {
        if (!upgradeTree.currencyProvider.hasOwnProperty(currencyName)) continue

        constructCurrency(currencyHolder, currencyName, upgradeTree)
    }

    grid.append(currencyHolder)
}

function setupCompletionDataForTraverserUpgrades(tiles, upgradeTree) {
    for (const tile of tiles) {
        if (!tile.traverseDirection) continue
        if (tile.traverseDirection === "out") continue

        const pageName = tile.traverseLocation
        const page = upgradeTree._getPage(pageName)

        if (!page) continue

        const ownedUpgrades = upgradeTree.getOwnedUpgrades(pageName)
        const upgrades = page.upgrades
        let totalUpgrades = upgrades.length

        for (const upgrade of upgrades) {
            if (!upgrade.owned) continue

            if (!upgrade.traverseDirection || upgrade.traverseDirection !== "out") continue

            totalUpgrades--
        }

        tile.traverseUpgradeData = {
            owned: ownedUpgrades.length,
            total: totalUpgrades
        }
    }
}

export function renderGrid(grid, tilesData, styleData, upgradeTree, optParams) {
    clearGrid(grid)

    const tiles = tilesData.tiles

    const moveHolder = constructMoveHolder(grid)
    const upgradeHolder = constructUpgradeHolder(moveHolder)

    setupCompletionDataForTraverserUpgrades(tiles, upgradeTree)

    renderTiles(upgradeHolder, tiles, styleData, upgradeTree, optParams)

    const currentPageName = upgradeTree.data.currentPage
    const ownedUpgrades = upgradeTree.getOwnedUpgrades(currentPageName)
    const page = upgradeTree._getPage(currentPageName)

    if (page && ownedUpgrades !== null) {
        const upgrades = page.upgrades
        let totalUpgrades = upgrades.length

        for (const upgrade of upgrades) {
            if (!upgrade.owned) continue

            if (!upgrade.traverseDirection || upgrade.traverseDirection !== "out") continue

            totalUpgrades--
        }

        constructCompletionText(grid, ownedUpgrades.length, totalUpgrades)
    }

    constructButtons(grid, upgradeTree)

    if (upgradeTree.currencyProvider && upgradeTree.currencyImages) {
        constructCurrencies(grid, upgradeTree)
    }

    return moveHolder
}

function clearGrid(grid) {
    while (grid.children.length > 0) {
        grid.firstChild.remove()
    }
}

function getTileOnGridTranslation(tileData) {
    const position = tileData.position

    let xDiff = 0

    if (position.x % 2 !== 0) xDiff = 45

    let translation = `${-50 + position.x * 80}% ${-50 - position.y * 90 - xDiff}%`

    return translation
}

function renderTile(grid, tileData, styleData, upgradeTree, optParams) {
    let tile

    tileData.parent = grid

    if (tileData.isKnown) {
        tile = constructTile(styleData, tileData, upgradeTree, optParams, getNeighborGridPositions, grid)
    }
    else {
        tile = constructUnknownTile(styleData, tileData, upgradeTree, optParams)
    }

    tile.style.translate = getTileOnGridTranslation(tileData)
}

function renderTiles(grid, tiles, styleData, upgradeTree, optParams) {
    for (const tileData of tiles) {
        renderTile(grid, tileData, styleData, upgradeTree, optParams)
    }
}

export function getNeighborGridPositions(x, y) {
    let gridPositions = [
        {
            x: x,
            y: y + 1
        },
        {
            x: x + 1,
            y: y
        },
        {
            x: x + 1,
            y: y - 1
        },
        {
            x: x,
            y: y - 1
        },
        {
            x: x - 1,
            y: y - 1
        },
        {
            x: x - 1,
            y: y
        }
    ]

    if (x % 2 === 1) {
        gridPositions = [
            {
                x: x,
                y: y + 1
            },
            {
                x: x + 1,
                y: y
            },
            {
                x: x + 1,
                y: y + 1
            },
            {
                x: x,
                y: y - 1
            },
            {
                x: x - 1,
                y: y
            },
            {
                x: x - 1,
                y: y + 1
            }
        ]
    }

    return gridPositions
}