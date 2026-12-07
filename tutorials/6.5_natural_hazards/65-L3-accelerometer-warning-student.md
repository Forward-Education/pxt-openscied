# 6.5 L3: Accelerometer warning code

## Analyze code

**On your own**

Find the block(s) of code that specify the range of input values to check for producing this output: **!**

## Plan your sensor program

**With a partner**

The maximum strength the accelerometer can detect is 8000 mg (8g).

Record your plan in your science notebook:

* List 3 different outputs you could produce on the screen (letters, numbers, or symbols) to indicate the difference between low, medium, and high magnitude earthquakes.
* List 3 different ranges of accelerometer values you want to use to activate these outputs.
* Identify where in the program you would need to add more conditionals (if-then statements) to check these other ranges.

## Prepare sensor stations @showdialog

**With a partner**

Rename your program. Include both partners' initials.

## Plug in the micro:bit @showdialog

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit @showdialog

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download the program

Download the program to your micro:bit.

Select ``|Download|``. When the download finishes, the micro:bit shows a heart and then clears.

Put on your impact goggles.

## Modify and test programs

**With a partner**

1. Make a small change to the program that is on the path to getting it to produce different outputs for 3 different magnitude earthquakes.
2. Download the modified program to your micro:bit when you are ready to test this change.
3. Test it by pressing button B. Then, carry out different shaking tests.
4. Repeat the previous three steps to adjust/tune your program.

Review how to undo your changes (Ctrl+Z), copy (Ctrl+C), paste (Ctrl+V), and drag and drop blocks of code.

```template
input.onButtonPressed(Button.A, function () {
    status = "default"
    basic.showString("A")
    basic.pause(500)
    maxinput = initialinput
})
function DisplayNewWarning () {
    if (maxinput > 2000 && maxinput < 4000) {
        basic.showString("!")
    }
}
input.onButtonPressed(Button.B, function () {
    status = "warn"
    basic.showString("B")
    basic.pause(500)
    maxinput = initialinput
})
let nextinput = 0
let maxinput = 0
let status = ""
let initialinput = 0
input.setAccelerometerRange(AcceleratorRange.EightG)
initialinput = input.acceleration(Dimension.Strength)
status = "default"
basic.showIcon(IconNames.Heart)
basic.pause(1000)
basic.clearScreen()
loops.everyInterval(500, function () {
    basic.clearScreen()
    if (status == "warn") {
        DisplayNewWarning()
    }
    maxinput = initialinput
})
basic.forever(function () {
    // The maximum value that can be detected is 8000 mg (or 8g)
    nextinput = input.acceleration(Dimension.Strength)
    serial.writeValue("Input", nextinput)
    if (nextinput > maxinput) {
        maxinput = nextinput
    }
})
```
