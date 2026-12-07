# 6.5 L7: Tsunameter early warning system

## Prepare sensor stations @showdialog

**With a partner**

Rename the program. Include both partners' initials.

## Plug in the micro:bit @showdialog

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit @showdialog

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download the program

Download the program to your micro:bit.

Select ``|Download|``. When the download finishes, the micro:bit shows **L**.

## Simulate some test cases

**With a partner**

Follow steps 5-9 in the directions for part B.

## Analyze code

**With your class**

Identify the part of the code that produces this warning for all ranges of inputs: **!**

* Why is this problematic?
* What could be changed in this code to respond to produce different output for only higher amplitude waves?
* What could be changed to produce different warnings for different amplitude waves?

## Modify and test your early warning system

**With a partner**

* Optional: In a 2nd browser window, open your earthquake sensor code from Lesson 3 if you wish.
* Modify the tsunami warning program in the original browser window from Part B so that it will produce different outputs indicating different levels of tsunamis.
* Download it to your micro:bit when you are ready to test it.
* Simulate different tsunami heights by repeating steps 5-8 in Part B.
* Press the icon on the micro:bit to test if the desired output warning will be produced.
* Repeat steps 11-14 as needed to refine your design.

## Final test

For the final test (if you are ready for it): Pressing the B button will toggle the data source your micro:bit is using between Local data mode (L) and Wireless data mode (W).

```template
input.onButtonPressed(Button.A, function () {
    initialBUOYinput = BUOYinput
    basic.showString("-")
    music.play(music.tonePlayable(262, music.beat(BeatFraction.Sixteenth)), music.PlaybackMode.UntilDone)
    basic.clearScreen()
})
function DisplayNewWarning () {
    if (maxBUOYheight > 0 && maxBUOYheight >= 0) {
        basic.showString("!")
    }
}
input.onButtonPressed(Button.B, function () {
    if (status == "W") {
        status = "L"
    } else if (status == "L") {
        status = "W"
    }
    basic.showString(status)
})
radio.onReceivedValue(function (name, value) {
    label = "Sensor" + name
    if (status == "W") {
        BUOYheight = value
        serial.writeValue(label, value)
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    DisplayNewWarning()
})
let BUOYheight = 0
let label = ""
let maxBUOYheight = 0
let BUOYinput = 0
let initialBUOYinput = 0
let status = ""
radio.setGroup(1)
status = "L"
basic.showString(status)
loops.everyInterval(2000, function () {
    if (status == "W") {
        DisplayNewWarning()
    }
    basic.clearScreen()
    maxBUOYheight = 0
})
basic.forever(function () {
    if (status == "L") {
        BUOYinput = Math.round(1000 * input.magneticForce(Dimension.Strength) ** 0.33)
        BUOYheight = BUOYinput - initialBUOYinput
    }
    if (BUOYheight > maxBUOYheight) {
        maxBUOYheight = BUOYheight
    }
    serial.writeValue("Height", BUOYheight)
})
```

```package
radio=radio
```
