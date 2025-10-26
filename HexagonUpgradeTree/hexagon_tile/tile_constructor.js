import { createDescriptionWindow } from "./tile_desc.js"

export function constructTile(styleData, tileData, upgradeTree, optParams, getNeighborGridPositions, grid) {
    const tile = document.createElement("div")

    styleToHexagonShape(tile)
    styleRootTile(tile, styleData)

    const innerTile = document.createElement("div")
    tile.append(innerTile)

    styleToHexagonShape(innerTile)
    styleInnerTile(innerTile, tileData)

    const tileGlow = document.createElement("div")
    innerTile.append(tileGlow)

    styleTileGlow(tileGlow)

    const tileImage = document.createElement("img")
    innerTile.append(tileImage)

    styleTileImage(tileImage, tileData)

    const tileName = document.createElement("p")
    innerTile.append(tileName)

    const tileNameOverwrite = document.createElement("p")
    innerTile.append(tileNameOverwrite) 

    let _tileTraverseText = null
    let _tileTraverseTextOverwrite = null

    if (tileData.owned) {
        styleTileNameNotOwned(tileName, tileNameOverwrite, tileData, styleData)

        if (tileData.traverseLocation) {
            const tileTraverseText = document.createElement("p")
            const tileTraverseTextOverwrite = document.createElement("p")

            innerTile.append(tileTraverseText)
            innerTile.append(tileTraverseTextOverwrite)

            if (tileData.traverseDirection === "out") {
                tileTraverseText.textContent = "Back"
                tileTraverseTextOverwrite.textContent = "Back"
            }
            else {
                tileTraverseText.textContent = "Open"
                tileTraverseTextOverwrite.textContent = "Open"
            }

            styleTraverseText(tileTraverseText, tileTraverseTextOverwrite, styleData)

            _tileTraverseText = tileTraverseText
            _tileTraverseTextOverwrite = tileTraverseTextOverwrite
        }
        else {
            styleTileNameOwned(tileName, tileNameOverwrite)
        }
    }   
    else {
        styleTileNameNotOwned(tileName, tileNameOverwrite, tileData, styleData)

        const tilePrice = document.createElement("div")
        innerTile.append(tilePrice)

        const currencyImage = document.createElement("img")
        tilePrice.append(currencyImage)

        const priceText = document.createElement("p")
        tilePrice.append(priceText)

        const priceTextOverwrite = document.createElement("p")
        tilePrice.append(priceTextOverwrite)

        styleTilePrice(tilePrice, currencyImage, priceText, priceTextOverwrite, tileData, styleData)

        innerTile.style.backgroundColor = styleData.tileNotOwnedColor
    }

    centerElement(tile)

    tileData.parent.append(tile)

    if (optParams && optParams.type === "buy-animation") {
        const animatedUpgradePosition = optParams.upgradePosition

        if (animatedUpgradePosition.x === tileData.position.x && animatedUpgradePosition.y === tileData.position.y) {
            tile.style.zIndex = "10"

            const buyAnimation = tile.animate(
                [
                    { scale: "1" },
                    { scale: "1.5" },
                    { scale: "1" }
                ],
                {
                    duration: 350,
                    iterations: 1
                }
            )
        }
        else {
            const neigborGridPositions = getNeighborGridPositions(animatedUpgradePosition.x, animatedUpgradePosition.y)

            for (const pos of neigborGridPositions) {
                if (pos.x !== tileData.position.x || pos.y !== tileData.position.y) continue                

                const effectAnimation = tile.animate(
                    [
                        { scale: "1" },
                        { scale: "1.1" },
                        { scale: "1" }
                    ],
                    {
                        duration: 350,
                        iterations: 1
                    }
                )
                effectAnimation.pause()

                setTimeout(() => { effectAnimation.play() }, 350)

                break
            }
        }
    }

    if (optParams && optParams.type === "on-page-enable") {
        const growAnim = tile.animate(
            [
                { scale: "0" },
                { scale: "1" }
            ],
            {
                duration: 200,
                iterations: 1
            }
        )
    }
    else if (optParams && optParams.type === "on-page-disable") {
        const shrinkAnim = tile.animate(
            [
                { scale: "1" },
                { scale: "0" }
            ],
            {
                duration: 200,
                iterations: 1
            }
        )
    }

    if (tileData.traverseUpgradeData) {
        const owned = tileData.traverseUpgradeData.owned
        const total = tileData.traverseUpgradeData.total

        let textSwitchState = false

        function animTextSwitch(_iid) {
            if (!document.body.contains(_tileTraverseText)) {
                clearInterval(_iid)

                return
            }

            if (textSwitchState) {
                _tileTraverseText.textContent = "Open"
                _tileTraverseTextOverwrite.textContent = "Open"
            }
            else {
                _tileTraverseText.textContent = `${owned}/${total}`
                _tileTraverseTextOverwrite.textContent = `${owned}/${total}`
            }

            textSwitchState = !textSwitchState
        }

        let iid = setInterval(() => { animTextSwitch(iid) }, 1500)
    }

    tile.addEventListener("click", () => {
        if (tileData.traverseLocation && tileData.owned) {
            upgradeTree._onTraverseUpgradeClick(tileData)
        }
        else {
            upgradeTree._onUpgradeActionTrigger(tileData)
        }
    })

    function adjustPosition(e) {
        const rect = grid.getBoundingClientRect()
        const c = window.getComputedStyle(grid.parentNode)
        const matrix = new DOMMatrix(c.transform)
        const scale = Math.sqrt(matrix.a * matrix.a + matrix.b * matrix.b)

        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top

        const scaledX = mouseX / (scale * 1.5)
        const scaledY = mouseY / (scale * 1.5)

        descWindow.style.left = `${scaledX + 10 / (scale * 1.5)}px`
        descWindow.style.top = `${scaledY + 10 / (scale * 1.5)}px`
    }

    let descWindow = null
    tile.addEventListener("mouseenter", (e) => {
        if (optParams && optParams.type === "on-page-disable") return

        if (descWindow) {
            descWindow.remove()
        }

        descWindow = createDescriptionWindow(tileData, styleData)
        grid.append(descWindow)

        adjustPosition(e)
    })
    tile.addEventListener("mousemove", (e) => {
        if (!descWindow) return

        adjustPosition(e)
    })
    tile.addEventListener("mouseleave", () => {
        if (!descWindow) return

        descWindow.remove()
    })
    tile.addEventListener("wheel", (e) => {
        if (!descWindow) return

        adjustPosition(e)
    })

    tileNameOverwrite.style.color = styleData.tileTextColor

    return tile
}

export function constructUnknownTile(styleData, tileData, upgradeTree, optParams) {
    const tile = document.createElement("div")

    styleToHexagonShape(tile)
    styleRootTile(tile, styleData)
    styleUnkownTileRoot(tile, styleData)

    const tileGlow = document.createElement("div")
    tile.append(tileGlow)

    styleTileGlow(tileGlow)

    tileGlow.style.boxShadow = "0 0 60px 30px #4d5569d5, 0 0 100px 60px #50506962, 0 0 140px 90px #41455517"

    const backgroundQuestionMarks = document.createElement("p")
    tile.append(backgroundQuestionMarks)

    const backgroundJumpAnimation = backgroundQuestionMarks.animate(
        [
            { top: "50%" },
            { top: "40%" },
            { top: "50%" },
            { top: "50%" },
            { top: "50%" },
            { top: "50%" }
        ],
        {
            duration: 900
        }
    )
    backgroundJumpAnimation.pause()

    styleBackgroundQuestionMarks(backgroundQuestionMarks)

    const foregroundQuestionMark = document.createElement("p")
    tile.append(foregroundQuestionMark)

    const jumpAnimation = foregroundQuestionMark.animate(
        [
            { top: "50%" },
            { top: "35%" },
            { top: "55%" }
        ],
        {
            duration: 400,
            iterations: 1
        }
    )

    const foregroundQuestionMarkOverwrite = document.createElement("p")
    tile.append(foregroundQuestionMarkOverwrite)

    const jumpAnimationOverwrite = foregroundQuestionMarkOverwrite.animate(
        [
            { top: "50%" },
            { top: "35%" },
            { top: "55%" }
        ],
        {
            duration: 400,
            iterations: 1
        }
    )

    jumpAnimation.addEventListener("finish", () => {
        if (!document.body.contains(foregroundQuestionMark)) return

        backgroundJumpAnimation.play()

        foregroundQuestionMark.style.top = "50%"
        foregroundQuestionMarkOverwrite.style.top = "50%"

        setTimeout(() => {
            if (!document.body.contains(foregroundQuestionMark)) return

            jumpAnimation.play()
            jumpAnimationOverwrite.play()
        }, 5000)
    })

    if (optParams && optParams.type === "on-page-enable") {
        const growAnim = tile.animate(
            [
                { scale: "0" },
                { scale: "1" }
            ],
            {
                duration: 200,
                iterations: 1
            }
        )
    }
    else if (optParams && optParams.type === "on-page-disable") {
        const shrinkAnim = tile.animate(
            [
                { scale: "1" },
                { scale: "0" }
            ],
            {
                duration: 200,
                iterations: 1
            }
        )
    }

    styleForegroundQuestionMark(foregroundQuestionMark, foregroundQuestionMarkOverwrite)

    centerElement(tile)

    tileData.parent.append(tile)

    return tile
}

function styleToHexagonShape(element) {
    //element.style.clipPath = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"
    element.style.clipPath = "polygon(25% 7.5%, 75% 7.5%, 100% 50%, 75% 92.5%, 25% 92.5%, 0% 50%)"
}

function centerElement(element) {
    element.style.position = "absolute"
    element.style.left = "50%"
    element.style.top = "50%"
    element.style.translate = "-50% -50%"
}

function styleRootTile(element, styleData) {
    element.style.backgroundColor = styleData.tileBorderColor
    element.style.width = "100px"
    element.style.height = "100px"
    element.style.position = "absolute"
    element.style.transition = "all 0.3s"
    element.style.cursor = "pointer"

    element.addEventListener("mouseenter", () => {
        element.style.scale = "1.1"
    })
    element.addEventListener("mouseleave", () => {
        element.style.scale = "1"
    })
}

function styleInnerTile(element, tileData) {
    element.style.backgroundColor = tileData.tileBackgroundColor
    element.style.width = "94px"
    element.style.height = "94px"
    element.style.pointerEvents = "none"
    
    centerElement(element)
}

function styleTileGlow(element, styleData) {
    element.style.boxShadow = "0 0 60px 30px #ffffffd5, 0 0 100px 60px #ffffff62, 0 0 140px 90px #ffffff17"
    element.style.width = "0px"
    element.style.height = "0px"
    
    centerElement(element)
}

function styleTileImage(element, tileData) {
    element.setAttribute("src", tileData.tileImage)
    element.style.width = "65px"
    element.style.height = "65px"

    centerElement(element)

    element.style.top = "40%"
    element.style.zIndex = "10"
}

function styleTileNameNotOwned(element, elementOverwrite, tileData, styleData) {
    element.textContent = tileData.tileText
    element.style.zIndex = "15"
    element.style.color = styleData.tileNameColor

    centerElement(element)

    element.style.margin = "0"
    element.style.width = "70%"
    element.style.top = "62.5%"
    element.style.fontSize = "0.67rem"
    element.style.display = "flex"
    element.style.alignItems = "center"
    element.style.justifyContent = "center"
    element.style.webkitTextStroke = "2.5px black"
    element.style.textStroke = "2.5px black"
    element.style.textAlign = "center"
    element.style.fontFamily = "Fredoka"
    element.style.fontWeight = "500"
    element.style.lineHeight = "1"

    elementOverwrite.textContent = element.textContent
    elementOverwrite.style.zIndex = "16"
    elementOverwrite.style.color = styleData.tileNameColor

    centerElement(elementOverwrite)

    elementOverwrite.style.margin = "0"
    elementOverwrite.style.width = "70%"
    elementOverwrite.style.top = "62.5%"
    elementOverwrite.style.fontSize = "0.67rem"
    elementOverwrite.style.display = "flex"
    elementOverwrite.style.alignItems = "center"
    elementOverwrite.style.justifyContent = "center"
    elementOverwrite.style.textAlign = "center"
    elementOverwrite.style.fontFamily = "Fredoka"
    elementOverwrite.style.fontWeight = "500"
    elementOverwrite.style.lineHeight = "1"
}

function styleTilePrice(tilePrice, currencyImage, priceText, priceTextOverwrite, tileData, styleData) {
    tilePrice.style.width = "50%"
    tilePrice.style.height = "20px"
    tilePrice.style.position = "absolute"
    tilePrice.style.left = "50%"
    tilePrice.style.translate = "-50%"
    tilePrice.style.bottom = "7.5%"

    currencyImage.setAttribute("src", tileData.tileCurrencyImage)
    currencyImage.style.height = "80%"
    currencyImage.style.top = "50%"
    currencyImage.style.translate = "0 -50%"
    currencyImage.style.position = "absolute"

    priceText.textContent = tileData.tilePriceText
    priceText.style.position = "absolute"
    priceText.style.top = "50%"
    priceText.style.translate = "0 -50%"
    priceText.style.margin = "0"
    priceText.style.width = "60%"
    priceText.style.right = "0"
    priceText.style.fontSize = "0.67rem"
    priceText.style.webkitTextStroke = "2.5px black"
    priceText.style.textStroke = "2.5px black"
    priceText.style.fontFamily = "Fredoka"
    priceText.style.fontWeight = "500"

    priceTextOverwrite.textContent = tileData.tilePriceText
    priceTextOverwrite.style.position = "absolute"
    priceTextOverwrite.style.top = "50%"
    priceTextOverwrite.style.translate = "0 -50%"
    priceTextOverwrite.style.margin = "0"
    priceTextOverwrite.style.width = "60%"
    priceTextOverwrite.style.right = "0"
    priceTextOverwrite.style.fontSize = "0.67rem"
    priceTextOverwrite.style.zIndex = "10"
    priceTextOverwrite.style.fontFamily = "Fredoka"
    priceTextOverwrite.style.fontWeight = "500"

    if (tileData.enoughCurrency) {
        priceTextOverwrite.style.color = styleData.enoughColor
    }
    else {
        priceTextOverwrite.style.color = styleData.notEnoughColor
    }
}

function styleTileNameOwned(tileName, tileNameOverwrite) {
    tileName.style.top = "72.5%"
    tileNameOverwrite.style.top = "72.5%"
    tileName.style.width = "65%"
    tileNameOverwrite.style.width = "65%"
}

function styleUnkownTileRoot(element, styleData) {
    element.style.backgroundColor = styleData.unknownTileBackgroundColor
}

function styleBackgroundQuestionMarks(element) {
    element.textContent = "?    ?"
    element.style.whiteSpace = "pre"
    element.style.color = "rgba(170, 170, 170, 1)"
    element.style.textAlign = "center"
    element.style.zIndex = "10"
    element.style.margin = "0"
    element.style.fontSize = "2rem"
    element.style.fontWeight = "bold"

    centerElement(element)
}

function styleForegroundQuestionMark(foregroundQuestionMark, foregroundQuestionMarkOverwrite) {
    foregroundQuestionMark.textContent = "?"
    foregroundQuestionMark.style.fontSize = "3rem"
    foregroundQuestionMark.style.zIndex = "15"
    foregroundQuestionMark.style.margin = "0"
    foregroundQuestionMark.style.fontWeight = "bold"
    foregroundQuestionMark.style.webkitTextStroke = "5px black"
    foregroundQuestionMark.style.textStroke = "5px black"
    foregroundQuestionMark.style.transition = "all 0.4s"

    centerElement(foregroundQuestionMark)

    foregroundQuestionMarkOverwrite.textContent = "?"
    foregroundQuestionMarkOverwrite.style.fontSize = "3rem"
    foregroundQuestionMarkOverwrite.style.zIndex = "16"
    foregroundQuestionMarkOverwrite.style.margin = "0"
    foregroundQuestionMarkOverwrite.style.fontWeight = "bold"
    foregroundQuestionMarkOverwrite.style.color = "white"
    foregroundQuestionMarkOverwrite.style.transition = "all 0.4s"

    centerElement(foregroundQuestionMarkOverwrite)
}

function styleTraverseText(element, elementOverwrite, styleData) {
    element.style.zIndex = "15"
    element.style.color = styleData.tileTraverseActionColor

    centerElement(element)

    element.style.margin = "0"
    element.style.width = "70%"
    element.style.top = "62.5%"
    element.style.fontSize = "0.67rem"
    element.style.display = "flex"
    element.style.alignItems = "center"
    element.style.justifyContent = "center"
    element.style.webkitTextStroke = "2.5px black"
    element.style.textStroke = "2.5px black"
    element.style.textAlign = "center"
    element.style.fontFamily = "Fredoka"
    element.style.fontWeight = "500"
    element.style.lineHeight = "1"
    element.style.top = "81.5%"

    elementOverwrite.style.zIndex = "16"
    elementOverwrite.style.color = styleData.tileTraverseActionColor

    centerElement(elementOverwrite)

    elementOverwrite.style.margin = "0"
    elementOverwrite.style.width = "70%"
    elementOverwrite.style.top = "62.5%"
    elementOverwrite.style.fontSize = "0.67rem"
    elementOverwrite.style.display = "flex"
    elementOverwrite.style.alignItems = "center"
    elementOverwrite.style.justifyContent = "center"
    elementOverwrite.style.textAlign = "center"
    elementOverwrite.style.fontFamily = "Fredoka"
    elementOverwrite.style.fontWeight = "500"
    elementOverwrite.style.lineHeight = "1"
    elementOverwrite.style.top = "81.5%"
}