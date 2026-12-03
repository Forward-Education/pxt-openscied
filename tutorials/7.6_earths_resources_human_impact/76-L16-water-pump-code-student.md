# 7.6 L16: Analyze water pump system code

## Analyze water pump system code

**With a partner**

The code in the workspace is the **water pump + soil moisture code**. The next step shows the **soil moisture sensor code**.

Use the directions on the Analyze & Compare Code handout to analyze the Water Pump Code.

Be prepared to share your observations with the class by taking an image of your code annotations.

To annotate the code, right-click a block, choose **Add Comment**, and type your note in the comment box.

## Soil moisture sensor code

This is the soil moisture sensor code. Compare it with the water pump + soil moisture code.

#### ~ tutorialhint

```blocks
let station_number = 3
let outputchoice = "station"
let inputcurrent = 0
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    datalogger.deleteLog()
    basic.showNumber(station_number)
})
basic.showNumber(station_number)
loops.everyInterval(1000, function () {
    if (outputchoice == "A" || outputchoice == "B") {
        inputcurrent = Math.round(opensciedModules.moisture1.moistureLevel())
        serial.writeValue("soil moisture data from micro:bit", inputcurrent)
        serial.writeNumbers([inputcurrent])
        datalogger.log(datalogger.createCV("Soil moisture (%)", inputcurrent))
    }
})
basic.forever(function () {
    inputcurrent = Math.round(opensciedModules.moisture1.moistureLevel())
    if (outputchoice == "A") {
        led.plotBarGraph(inputcurrent, 100)
    } else if (outputchoice == "B") {
        if (inputcurrent >= 50) {
            basic.showIcon(IconNames.Happy)
        } else if (inputcurrent > 20) {
            basic.showLeds(`
                . . . . .
                . # . # .
                . . . . .
                . # # # .
                . . . . .
                `)
        } else {
            basic.showIcon(IconNames.Sad)
        }
    }
    basic.pause(200)
})
```

## Annotate the Water Pump Code

* Circle places where there are differences between the soil moisture sensor and water pump + soil moisture code. Briefly explain what you think these differences do or mean. How might they help operate the pump?
* Check (✔) places where similar-looking code blocks in the Water Pump Code are slightly different. Briefly explain what you think these differences do or mean.

Use comments for your circles and checks. Then complete the rest of the Analyze & Compare Code handout.

```template

input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    outputchoice = "station"
    basic.showIcon(IconNames.Yes)
})
let input2 = 0
let outputchoice = ""
outputchoice = "station"
basic.showIcon(IconNames.Yes)
basic.forever(function () {
    input2 = opensciedModules.moisture1.moistureLevel()
    serial.writeValue("data from micro:bit", input2)
    if (outputchoice == "A") {
        if (input2 >= 50) {
            basic.showIcon(IconNames.Happy)
            opensciedModules.pump.setOn(false)
        } else if (input2 > 20 && input2 < 50) {
            basic.showLeds(`
                . . . . .
                . # . # .
                . . . . .
                . # # # .
                . . . . .
                `)
            opensciedModules.pump.setOn(false)
        } else {
            basic.showIcon(IconNames.Sad)
            opensciedModules.pump.timedRun(500)
        }
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
datalogger=datalogger
```
