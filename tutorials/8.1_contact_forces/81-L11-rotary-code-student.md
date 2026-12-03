# 8.1 L11: Rotary code

## Make sense of the rotary code

**With a partner**

This is the code for the rotary station from Lesson 9. Make sense of the code by annotating it. Identify loops, conditionals, variables, and other interesting features.

To annotate the code, right-click a block, choose **Add Comment**, and type your note in the comment box.

## On start and buttons

#### ~ tutorialhint

```blocks
let station_name = ""
station_name = "R"
basic.showString(station_name)
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
})
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    basic.showString(station_name)
})
```

## Turning the dial

#### ~ tutorialhint

```blocks
opensciedModules.dial1.onRotated(opensciedEnums.ClockwiseCounterclockwise.Clockwise, function () {
    led.plotBarGraph(Math.abs(opensciedModules.dial1.position()) * 18, 360)
})
opensciedModules.dial1.onRotated(opensciedEnums.ClockwiseCounterclockwise.Counterclockwise, function () {
    // Counts down as the stick turns back toward the start, and below 0 past it.
    basic.showNumber(opensciedModules.dial1.position() * 18)
})
```

## Discuss

**With your class**

How did your sensor's program use:

* variables?
* loops?
* conditionals?

What was new or interesting about your sensor's program?

## Modify and test the code

**With a partner**

Modify the code, one change at a time, based on your plan. Test the change using the simulator.

If the change works in the simulator, go on to the next steps to download it. If it does not work, debug your code and try again.

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable. If the micro:bit is already in a Breakout Board, make sure the Breakout Board is turned on.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows the letter **R**.

## Test it

1. Insert the micro:bit into the Breakout Board and connect the rotary sensor to a sensor port with a reversible cable.
2. Turn on the Breakout Board (the on/off switch is on the side).
3. Test the change with the sensor.

If the change does not work, debug your code and try again.


```template
input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
})
opensciedModules.dial1.onRotated(opensciedEnums.ClockwiseCounterclockwise.Clockwise, function () {
    led.plotBarGraph(Math.abs(opensciedModules.dial1.position()) * 18, 360)
})
opensciedModules.dial1.onRotated(opensciedEnums.ClockwiseCounterclockwise.Counterclockwise, function () {
    // Counts down as the stick turns back toward the start, and below 0 past it.
    basic.showNumber(opensciedModules.dial1.position() * 18)
})
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    basic.showString(station_name)
})
input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
})
let station_name = ""
station_name = "R"
basic.showString(station_name)
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
```
