# 8.2 L3: Button-activated sound code

## Analyze and Select Code

**With your group**

Review the two MakeCode programs to activate the sound on the micro:bits you will use in your investigation. As you work in your group to review the two programs, discuss the following questions:

1. What are the inputs that activate the different outputs?
2. What outputs are produced by each code?
    * a. What possible issue(s) could develop if everyone uses the identified output?
3. What change(s) would your group make to the code so that, be sure to record these in your science notebook...
    * a. it does not cause the issue(s) you identified in question 2a?
    * b. it will allow you to accurately record data?

## Choose a program

**With your group**

Add which MakeCode program your group will use for question 6 in the Plan the Investigation portion of your Investigate Sound Movement handout.

If your group chose the button-activated program, keep going with this tutorial. If not, use the light-activated sound code tutorial instead.

## Orient to the MakeCode Virtual Interface

**With your group**

Review the virtual interface for testing modifications to the code.

Press button A on the 1st micro:bit to make a 2nd (receiver) micro:bit appear.

## Modify and Test MakeCode Program

**With your group**

Modify the program based on what you recorded in your science notebooks.

Test any changes using the virtual interface.

## Get ready to download @showdialog

You will download your modified code onto your two micro:bits when you carry out your investigation. The next steps show how. If you do not have your micro:bits yet, select **Next** to read them.

## Plug in the micro:bit @showdialog

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit @showdialog

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows your radio channel number.

Unplug the micro:bit and repeat for your second micro:bit.

## Finish and share

Select **Done**. Then rename the project with the initials of those in your group and share the project link, as slides L and M show.

```template
input.onButtonPressed(Button.A, function () {
    radio.sendString("A")
})
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
    // if you change this sound to something other than "spring", then make the same change in the "on button B" blocks of code.
    music.play(music.builtinPlayableSoundEffect(soundExpression.spring), music.PlaybackMode.UntilDone)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showString("B")
    // if you change this sound to something other than "spring", then make the same change in the "on radio received" blocks of code.
    music.play(music.builtinPlayableSoundEffect(soundExpression.spring), music.PlaybackMode.UntilDone)
    basic.clearScreen()
})
// Change this value to prevent interference from other groups. Pick a number between 2 and 255 and tell your teacher what you picked.
let myradiochannel = 1
radio.setGroup(myradiochannel)
basic.showNumber(myradiochannel)
// The maximum volume you can set this to is 255.
music.setVolume(127)
```

```package
radio=radio
```
