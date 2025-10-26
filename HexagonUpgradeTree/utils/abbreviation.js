const abbrs = [
    "k", "m", "b", "t", "qd", "qi", "sx", "sp", "oc", "no", "dc"
]

export function getNumberAbbreviation(number) {
    let numberString = number.toString()

    const digits = numberString.length

    if (digits < 4) return numberString

    const parts = Math.floor(digits / 3)
    const forwardDigits = digits - parts * 3

    let abbrNumber = numberString.slice(0, forwardDigits)

    const numbersToAdd = 3 - forwardDigits
    const additionalNumbers = numberString.slice(forwardDigits, forwardDigits + numbersToAdd)

    if (additionalNumbers !== "00" && additionalNumbers !== "0") {
        if (additionalNumbers.length === 2 && additionalNumbers[1] === "0") {
            abbrNumber += "." + additionalNumbers[0]
        }   
        else {
            abbrNumber += "." + additionalNumbers
        }
    }

    const abbr = abbrs[parts - 1]

    if (!abbr) {
        abbrNumber += abbrs[abbrs.length - 1] + "*10^" + ((parts - abbrs.length) * 3).toString()
    }
    else {
        abbrNumber += abbr
    }

    return abbrNumber
}

/*
100 
1000
16251212
6545454545145145
*/