import { UpgradeTree } from "./upgrade_tree_objects/upgrade_tree_object.js"

let _initRun = false
let _upgradeTrees = []

function initCheck() {
    if (!_initRun) {
        _initRun = true

        init()
    }
}

/**
 * Creates an upgrade tree
 * 
 * @param {object} styleData - Style data for rendering
 * @param {string} [localStorageKey=null] - Optional key for storing data in local storage
 * @returns {UpgradeTree}
 */
export function createHexagonUpgradeTree(styleData, localStorageKey = null) {
    initCheck()

    const upgradeTree = new UpgradeTree(styleData, localStorageKey)

    _upgradeTrees.push(upgradeTree)

    return upgradeTree
}

/**
 * Creates style data for upgrade tree
 * 
 * @param {object} styleOptions - Additional style overwrites
 * @param {string} [styleOptions.tileBorderColor="white"]
 * @param {string} [styleOptions.tileNotOwnedColor="white"]
 * @param {string} [styleOptions.tileTextColor="white"] 
 * @param {string} [styleOptions.notEnoughColor="red"]
 * @param {string} [styleOptions.enoughColor="white"] 
 * @param {string} [styleOptions.unknownTileBackgroundColor="rgba(30, 33, 46, 1)"] 
 * @param {string} [styleOptions.tileTraverseActionColor="rgba(238, 234, 17, 1)"]
 * @param {string} [styleOptions.tileHoverWindowBackgroundColor="rgba(240, 240, 240, 1)"]
 * @param {string} [styleOptions.tileHoverWindowBorderColor="black"]
 * @param {string} [styleOptions.tileHoverWindowNameColor="black"]
 * @param {string} [styleOptions.tileHoverWindowLineColor="rgba(196, 196, 196, 1)"]
 * @param {string} [styleOptions.tileHoverWindowDescColor="rgba(150, 150, 150, 1)"]
 * @returns {object}
 */
export function createHexagonUpgradeTreeStyle(styleOptions) {
    initCheck()

    let tileBorderColor = "white"
    let tileNameColor = "white"
    let tileNotOwnedColor = "black"
    let tileTextColor = "white"
    let notEnoughColor = "red"
    let enoughColor = "white"
    let unknownTileBackgroundColor = "rgba(30, 33, 46, 1)"
    let tileTraverseActionColor = "rgba(238, 234, 17, 1)"
    let tileHoverWindowBackgroundColor = "rgba(240, 240, 240, 1)"
    let tileHoverWindowBorderColor = "black"
    let tileHoverWindowNameColor = "black"
    let tileHoverWindowLineColor = "rgba(196, 196, 196, 1)"
    let tileHoverWindowDescColor = "rgba(150, 150, 150, 1)"

    let styleData = {
        tileBorderColor: tileBorderColor,
        tileNameColor: tileNameColor,
        tileNotOwnedColor: tileNotOwnedColor,
        tileTextColor: tileTextColor,
        notEnoughColor: notEnoughColor,
        enoughColor: enoughColor,
        unknownTileBackgroundColor: unknownTileBackgroundColor,
        tileTraverseActionColor: tileTraverseActionColor,
        tileHoverWindowBackgroundColor: tileHoverWindowBackgroundColor,
        tileHoverWindowBorderColor: tileHoverWindowBorderColor,
        tileHoverWindowNameColor: tileHoverWindowNameColor,
        tileHoverWindowLineColor: tileHoverWindowLineColor,
        tileHoverWindowDescColor: tileHoverWindowDescColor
    }

    if (typeof(styleOptions) !== "object") return styleData

    for (const key in styleOptions) {
        const value = styleOptions[key]

        if (!styleData[key]) continue

        styleData[key] = value
    }

    return styleData
}

function preconnectGoogleapis() {
    const googleapis = document.createElement("link")
    googleapis.rel = "preconnect"
    googleapis.href = "https://fonts.googleapis.com"

    document.head.append(googleapis)
}

function preconnectGstatic() {
    const gstatic = document.createElement("link")
    gstatic.rel = "preconnect"
    gstatic.href = "https://fonts.gstatic.com"
    gstatic.crossOrigin = ""

    document.head.append(gstatic)
}

function connectFont() {
    const font = document.createElement("link")
    font.rel = "stylesheet"
    font.href = "https://fonts.googleapis.com/css2?family=Fredoka:wght@300..700&display=swap"

    document.head.append(font)
}

function loadFonts() {
    const isGoogleapisPreconnected = !!document.querySelector(
        'link[rel="preconnect"][href="https://fonts.googleapis.com"]'
    )

    if (!isGoogleapisPreconnected) {
        preconnectGoogleapis()
    }

    const isGstaticPreconnected = !!document.querySelector(
        'link[rel="preconnect"][href="https://fonts.gstatic.com"][crossorigin=""]'
    )
    
    if (!isGstaticPreconnected) {
        preconnectGstatic()
    }
    
    const fontLinks = [...document.querySelectorAll('link[rel="stylesheet"][href*="fonts.googleapis.com"]')].map(link => link.href)
    const fontLinksSet = new Set(fontLinks)
    
    if (!fontLinksSet.has("https://fonts.googleapis.com/css2?family=Fredoka:wght@300..700&display=swap")) {
        connectFont()
    }
}

function init() {
    loadFonts()
}