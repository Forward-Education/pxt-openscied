# 7.6 L10: Analyze and modify the carbon dioxide sensor code

## Analyze carbon dioxide sensor code

**With a partner**

The code in the workspace is the carbon dioxide sensor code.

* What variable or variables are being measured and recorded?
* What is the initial input?
* What are the final outputs?
* What steps happen in between?

To annotate the code, right-click a block, choose **Add Comment**, and type your note in the comment box.

## Modify carbon dioxide sensor code

**With your class**

For the sending device:

* What blocks do we need to add to the CO2 code?
* Where would they go within the CO2 code?

The radio blocks are in the ``||radio:Radio||`` category.

For the receiving device:

* What, if anything, needs to be changed?

```template
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    basic.showIcon(IconNames.Yes)
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
})
let OUTPUT = 0
let HUMIDITY = 0
let CO2 = 0
let outputchoice = ""
outputchoice = "station"
basic.showIcon(IconNames.Yes)

basic.forever(function () {
    CO2 = opensciedModules.eCO2.eco2()
    HUMIDITY = Math.round(opensciedModules.bmeHumidity.humidity())
    if (outputchoice == "A") {
        OUTPUT = CO2
        serial.writeValue("CO2: ", OUTPUT)
    }
    if (outputchoice == "B") {
        OUTPUT = HUMIDITY
        serial.writeValue("Humidity", OUTPUT)
    }
    if (outputchoice == "A" || outputchoice == "B") {
        basic.showNumber(OUTPUT)
    }
    basic.pause(5000)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
radio=radio
```
