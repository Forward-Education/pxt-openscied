# 8.1 L11: Slide code

## Make sense of the slide code

**With a partner**

This is the code for the slide station from Lesson 9. Make sense of the code by annotating it. Identify loops, conditionals, variables, and other interesting features.

To annotate the code, right-click a block, choose **Add Comment**, and type your note in the comment box.

## On start, buttons and logo

#### ~ tutorialhint

```blocks
let output = ""
let station_name = ""
music.setBuiltInSpeakerEnabled(true)
station_name = "S"
output = "station"
basic.showString(station_name)
input.onButtonPressed(Button.A, function () {
    output = "A"
    music.setVolume(0)
})
input.onButtonPressed(Button.B, function () {
    output = "B"
    basic.clearScreen()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.setVolume(255)
    music.ringTone(262)
})
input.onButtonPressed(Button.AB, function () {
    output = "station"
    basic.showString(station_name)
    music.setVolume(0)
})
```

## Forever

#### ~ tutorialhint

```blocks
let output = ""
basic.forever(function () {
    if (output == "A") {
        led.plotBarGraph(opensciedModules.slider1.position(), 98)
    }
    if (output == "B") {
        music.setVolume(Math.map(opensciedModules.slider1.position(), 0, 100, 0, 255))
        music.ringTone(262)
        basic.clearScreen()
    }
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
2. When the download finishes, the micro:bit shows the letter **S**.

## Test it

1. Insert the micro:bit into the Breakout Board and connect the slide sensor to a sensor port with a reversible cable.
2. Turn on the Breakout Board (the on/off switch is on the side).
3. Test the change with the sensor.

If the change does not work, debug your code and try again.


```template
input.onButtonPressed(Button.A, function () {
    output = "A"
    music.setVolume(0)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.setVolume(255)
    music.ringTone(262)
})
input.onButtonPressed(Button.AB, function () {
    output = "station"
    basic.showString(station_name)
    music.setVolume(0)
})
input.onButtonPressed(Button.B, function () {
    output = "B"
    basic.clearScreen()
})
let output = ""
let station_name = ""
music.setBuiltInSpeakerEnabled(true)
station_name = "S"
output = "station"
basic.showString(station_name)
basic.forever(function () {
    if (output == "A") {
        led.plotBarGraph(opensciedModules.slider1.position(), 98)
    }
    if (output == "B") {
        music.setVolume(Math.map(opensciedModules.slider1.position(), 0, 100, 0, 255))
        music.ringTone(262)
        basic.clearScreen()
    }
})
```

```package
openscied=github:Forward-Education/pxt-openscied#v1.0.2
```
