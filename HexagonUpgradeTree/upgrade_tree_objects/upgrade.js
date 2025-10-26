export class Upgrade {
    constructor(name, desc, image, price, currency, position, backgroundColor, tag = "untagged") {
        this.setName(name)
        this.setDesc(desc)
        this.setImage(image)
        this.setPrice(price)
        this.setCurrency(currency)
        this.setPosition(position)
        this.setBackgroundColor(backgroundColor)
        this.setTag(tag)

        this.owned = false
    }

    setName(name) {
        this.name = name
    }

    setDesc(desc) {
        this.desc = desc
    }

    setImage(image) {
        this.image = image
    }

    setPrice(price) {
        this.price = price
    }

    setCurrency(currency) {
        this.currency = currency
    }

    setPosition(position) {
        this.position = position
    }

    setBackgroundColor(backgroundColor) {
        this.backgroundColor = backgroundColor
    }

    setTag(tag) {
        this.tag = tag
    }
}

export class PageTraverserUpgrade extends Upgrade {
    constructor(name, desc, image, price, currency, position, backgroundColor, traverseLocation, traverseDirection, tag = "untagged") {
        super(name, desc, image, price, currency, position, backgroundColor, tag)

        this.setTraverseLocation(traverseLocation)
        this.setTraverseDirection(traverseDirection)
    }
    
    setTraverseLocation(location) {
        this.traverseLocation = location
    }

    setTraverseDirection(direction) {
        this.traverseDirection = direction

        if (direction === "out") {
            this.owned = true
        }
    }
}