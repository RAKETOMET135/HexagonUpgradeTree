import { createHexagonUpgradeTree, createHexagonUpgradeTreeStyle } from "./HexagonUpgradeTree/hexagon_upgrades_main.js"

const UPGRADE_TREE_SAVE_KEY = "upgradetree_test1"

function example() {
    function onUpgradeStateChange(upgrade, state) {
        //states: purchase, load, remove
    }

    const styleData = createHexagonUpgradeTreeStyle()
    const upgradeTree = createHexagonUpgradeTree(styleData, UPGRADE_TREE_SAVE_KEY)

    const currencies = {
        coins: 56415154,
        diamonds: 12666626626
    }

    const currencyImages = {
        coins: "example_images/example_upgrade_currency.png",
        diamonds: "example_images/example_upgrade_currency2.png"
    }

    const currencyColors = {
        coins: "rgba(231, 211, 99, 1)",
        diamonds: "rgba(196, 215, 243, 1)"
    }

    const currencyProvider = {
        currency: currencies,
        currencyImages: currencyImages,
        currencyColors: currencyColors
    }

    upgradeTree.setCurrencyProvider(currencyProvider)
    upgradeTree.setUpgradeStateChangeCallback(onUpgradeStateChange)

    const upgrade0 = upgradeTree.createUpgrade(
        "More coins",
        "Grants +20% more coins when clicking",
        "example_images/example_upgrade_image.png", 100, "coins", 
        {
            x: 0,
            y: 0
        },
        "rgba(94, 96, 231, 1)",
        "r1"
    )
    const upgrade1 = upgradeTree.createUpgrade(
        "Gem drop chance",
        "Gem drop rait chance increase by 10%",
        "example_images/example_upgrade_image.png", 200, "coins",
        {
            x: 0,
            y: -1
        },
        "rgba(94, 96, 231, 1)",
        "r2"
    )
    const upgrade2 = upgradeTree.createUpgrade(
        "Critical hits", 
        "Every hit has a chance of performing double the damage and collecting double the coins",
        "example_images/example_upgrade_image.png", 400, "diamonds",
        {
            x: 0,
            y: -2
        },
        "rgba(94, 96, 231, 1)",
        "r3"
    )
    const traverseUpgrade = upgradeTree.createTraverseUpgrade(
        "Potions", 
        "Unlock ability to create and use potions",
        "example_images/example_upgrade_image.png", 200, "coins",
        {
            x: 1,
            y: 0
        },
        "rgba(219, 161, 52, 1)",
        "potions",  //upgrade page to traverse to (name)
        "in",       //in -> enter upgrade page; out -> exit upgrade page (only changes the text 'open' or 'back')
        "rt-potions"
    )

    upgradeTree.addUpgradePage("root", [upgrade0, upgrade1, upgrade2, traverseUpgrade], upgrade0)
    upgradeTree.setRootUpgradePage("root")
    
    const traverseUpgradeBack = upgradeTree.createTraverseUpgrade(
        "Potions", 
        "",
        "example_images/example_upgrade_image.png", 0, "",
        {
            x: 0,
            y: 0
        },
        "rgba(252, 70, 70, 1)",
        "root",
        "out",
        "rt-potions-back"
    )
    const upgrade3 = upgradeTree.createUpgrade(
        "Better potions", 
        "All potions last 1.2 times longer",
        "example_images/example_upgrade_image.png", 100, "coins",
        {
            x: 0,
            y: 1
        },
        "rgba(94, 231, 112, 1)",
        "p1"
    )
    
    upgradeTree.addUpgradePage("potions", [traverseUpgradeBack, upgrade3])
    
    upgradeTree.loadData()

    const exampleButton = document.querySelector("#example-button")

    exampleButton.addEventListener("click", () => { upgradeTree.openUpgradeTree() })

    //
    //window.addEventListener("beforeunload", () => { upgradeTree.saveData() })
}

example()