export function createDescriptionWindow(tileData, styleData) {
    const descWindow = document.createElement("div")

    styleDescBackground(descWindow, styleData)

    const descHeader = document.createElement("h1")
    descHeader.textContent = tileData.tileText

    descWindow.append(descHeader)

    styleDescHeader(descHeader, styleData)

    if (tileData.tileDesc !== "") {
        const line = document.createElement("div")

        descWindow.append(line)

        styleLine(line, styleData)

        const desc = document.createElement("p")
        desc.textContent = tileData.tileDesc

        descWindow.append(desc)

        styleDesc(desc, styleData)
    }

    if (!tileData.owned) {
        const price = document.createElement("div")
        
        descWindow.append(price)

        const currency = document.createElement("img")
        currency.setAttribute("src", tileData.tileCurrencyImage)

        price.append(currency)

        const priceText = document.createElement("p")
        const priceTextOverwrite = document.createElement("p")

        priceText.textContent = tileData.tilePriceText
        priceTextOverwrite.textContent = tileData.tilePriceText

        price.append(priceText)
        price.append(priceTextOverwrite)

        stylePrice(price, currency, priceText, priceTextOverwrite, tileData)
    }

    return descWindow
}

function styleDescBackground(descWindow, styleData) {
    descWindow.style.width = "150px"
    descWindow.style.height = "auto"
    descWindow.style.border = "2px solid " + styleData.tileHoverWindowBorderColor
    descWindow.style.borderRadius = "10px"
    descWindow.style.position = "absolute"
    descWindow.style.zIndex = "50"
    descWindow.style.pointerEvents = "none"
    descWindow.style.backgroundColor = styleData.tileHoverWindowBackgroundColor
}

function styleDescHeader(descHeader, styleData) {
    descHeader.style.width = "100%"
    descHeader.style.height = "20px"
    descHeader.style.fontSize = "1rem"
    descHeader.style.margin = "0"
    descHeader.style.marginTop = "3px"
    descHeader.style.marginBottom = "3px"
    descHeader.style.fontFamily = "Fredoka"
    descHeader.style.textAlign = "center"
    descHeader.style.color = styleData.tileHoverWindowNameColor
}

function styleLine(line, styleData) {
    line.style.height = "1px"
    line.style.width = "100%"
    line.style.background = `linear-gradient(90deg,rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0) 22%, ${styleData.tileHoverWindowLineColor} 53%, rgba(196, 196, 196, 0) 78%, rgba(0, 0, 0, 0) 100%)`
}

function styleDesc(desc, styleData) {
    desc.style.width = "100%"
    desc.style.margin = "0"
    desc.style.marginTop = "3px"
    desc.style.marginBottom = "3px"
    desc.style.fontFamily = "Fredoka"
    desc.style.fontSize = "0.75rem"
    desc.style.textAlign = "center"
    desc.style.color = styleData.tileHoverWindowDescColor
    desc.style.fontWeight = "600"
}

function stylePrice(price, currency, priceText, priceTextOverwrite, tileData) {
    price.style.width = "50%"
    price.style.height = "25px"
    price.style.position = "relative"
    price.style.left = "50%"
    price.style.translate = "-50%"
    price.style.marginBottom = "3px"

    currency.style.height = "100%"
    currency.style.position = "absolute"
    currency.style.left = "0"
    currency.style.top = "0"

    priceText.style.position = "absolute"
    priceText.style.left = "25px"
    priceText.style.width = "calc(100% - 25px)"
    priceText.style.top = "0"
    priceText.style.height = "100%"
    priceText.style.display = "flex"
    priceText.style.justifyContent = "center"
    priceText.style.alignItems = "center"
    priceText.style.margin = "0"
    priceText.style.fontFamily = "Fredoka"
    priceText.style.fontWeight = "700"
    priceText.style.webkitTextStroke = "3px black"
    priceText.style.textStroke = "3px black"

    priceTextOverwrite.style.position = "absolute"
    priceTextOverwrite.style.left = "25px"
    priceTextOverwrite.style.width = "calc(100% - 25px)"
    priceTextOverwrite.style.top = "0"
    priceTextOverwrite.style.height = "100%"
    priceTextOverwrite.style.display = "flex"
    priceTextOverwrite.style.justifyContent = "center"
    priceTextOverwrite.style.alignItems = "center"
    priceTextOverwrite.style.margin = "0"
    priceTextOverwrite.style.fontFamily = "Fredoka"
    priceTextOverwrite.style.fontWeight = "700"
    priceTextOverwrite.style.color = tileData.tileCurrencyColor
}