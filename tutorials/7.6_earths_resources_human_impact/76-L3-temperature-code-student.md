# 7.6 L3: Examine the temperature sensor code

## Examine the temperature sensor code

**With your class**

The code in the workspace is the temperature sensor code.

* What do you notice about this code?

## On start

**Turn and Talk**

The hint shows this portion of the code.

* What output would you expect this portion of the temperature sensor code to produce?

Be prepared to share your ideas with the class.

```blocks
let station_number = 1
basic.showNumber(station_number)
```

## Button A

**With a partner**

Examine the button A blocks. The hint shows them.

* What are the variables in the code? Which would be an input? an output?
* What other inputs and outputs are there?

To annotate the code, right-click a block, choose **Add Comment**, and type your note in the comment box.

```blocks
let outputchoice = "station"
let inputcurrent = 0
input.onButtonPressed(Button.A, function () {
    outputchoice = "A"
    basic.clearScreen()
})
basic.forever(function () {
    inputcurrent = opensciedModules.round(opensciedModules.bmeTemperature.readTemperature(opensciedEnums.TemperatureUnit.Celsius), 1)
    if (outputchoice == "A") {
        led.plotBarGraph(inputcurrent, 35)
    }
})
```

## Button B

**With a partner**

Examine the button B blocks. The hint shows them.

* How are the variables similar or different from those in the button A blocks?
* What other inputs and outputs are there?

```blocks
let outputchoice = "station"
let inputcurrent = 0
input.onButtonPressed(Button.B, function () {
    outputchoice = "B"
    basic.clearScreen()
})
basic.forever(function () {
    inputcurrent = opensciedModules.round(opensciedModules.bmeTemperature.readTemperature(opensciedEnums.TemperatureUnit.Celsius), 1)
    if (outputchoice == "A") {
        led.plotBarGraph(inputcurrent, 35)
    } else if (outputchoice == "B") {
        basic.showNumber(inputcurrent)
    }
    basic.pause(200)
})
```

## If A or B

**Turn and Talk**

The hint shows this portion of the code.

* What do you think this portion of the code does that we have not already explained?

```blocks
let outputchoice = "station"
let inputcurrent = 0
loops.everyInterval(1000, function () {
    if (outputchoice == "A" || outputchoice == "B") {
        inputcurrent = opensciedModules.round(opensciedModules.bmeTemperature.readTemperature(opensciedEnums.TemperatureUnit.Celsius), 1)
        serial.writeValue("temp data from micro:bit", inputcurrent)
        serial.writeNumbers([inputcurrent])
        datalogger.log(datalogger.createCV("Temperature (C)", inputcurrent))
    }
})
```

```template
let station_number = 1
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
        inputcurrent = opensciedModules.round(opensciedModules.bmeTemperature.readTemperature(opensciedEnums.TemperatureUnit.Celsius), 1)
        serial.writeValue("temp data from micro:bit", inputcurrent)
        serial.writeNumbers([inputcurrent])
        datalogger.log(datalogger.createCV("Temperature (C)", inputcurrent))
    }
})
basic.forever(function () {
    inputcurrent = opensciedModules.round(opensciedModules.bmeTemperature.readTemperature(opensciedEnums.TemperatureUnit.Celsius), 1)
    if (outputchoice == "A") {
        led.plotBarGraph(inputcurrent, 35)
    } else if (outputchoice == "B") {
        basic.showNumber(inputcurrent)
    }
    basic.pause(200)
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.1.3
datalogger=datalogger
```
