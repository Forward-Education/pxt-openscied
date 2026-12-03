# 7.6 L16: Implement code changes

## Implement code changes

**With your group**

The code in the workspace is the water pump + soil moisture code.

* Implement the changes you developed and test them on the MakeCode platform. Use your station number as your radio group.
* Save your code as instructed by your teacher.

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
radio=radio
```
