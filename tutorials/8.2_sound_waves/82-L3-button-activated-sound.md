# 8.2 L3: Button-activated sound source (teacher setup)

## Before you start

This is the program for the **button-activated sound source** in the Lesson 3 Sound Movement Investigations. You download the same program to 2 micro:bits. Each one runs on a CHARGE pack connected with a JST cable.

Press **A** on one micro:bit: the other micro:bit shows "A" and plays a sound (by radio). Press **B**: the same micro:bit shows "B" and plays the sound.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` sets ``myradiochannel`` to 1, uses it as the radio group, shows the number and sets the volume to 127. The maximum volume is 255.

Both micro:bits must use the same radio channel. In Lesson 3, each group that chooses this program picks its own number between 2 and 255 and records it, so other groups cannot set off their micro:bits.

#### ~ tutorialhint

```blocks
let myradiochannel = 1
radio.setGroup(myradiochannel)
basic.showNumber(myradiochannel)
music.setVolume(127)
```

## Buttons A and B

* **A** sends the letter "A" by radio to the other micro:bit.
* **B** shows "B", plays the spring sound on this micro:bit and clears the screen.

#### ~ tutorialhint

```blocks
input.onButtonPressed(Button.A, function () {
    radio.sendString("A")
})
input.onButtonPressed(Button.B, function () {
    basic.showString("B")
    // if you change this sound to something other than "spring", then make the same change in the "on radio received" blocks of code.
    music.play(music.builtinPlayableSoundEffect(soundExpression.spring), music.PlaybackMode.UntilDone)
    basic.clearScreen()
})
```

## Radio: receiving

When a micro:bit receives a letter by radio, it shows the letter, plays the spring sound and clears the screen.

The spring sound is in two places, button B and radio receiving. The comments in the code remind students to make the same change in both places if they change the sound.

#### ~ tutorialhint

```blocks
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
    // if you change this sound to something other than "spring", then make the same change in the "on button B" blocks of code.
    music.play(music.builtinPlayableSoundEffect(soundExpression.spring), music.PlaybackMode.UntilDone)
    basic.clearScreen()
})
```

## Plug in the micro:bit

Plug the micro:bit into your computer with the USB cable.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pluganim.webp" alt="Plug micro:bit into USB port on computer" style="display: block; width: 40%; margin:auto;">

## Pair the micro:bit

Click the three dots beside the ``|Download|`` button, then click on _Connect Device_.
Next, follow the steps to pair your micro:bit.

<img src="https://raw.githubusercontent.com/Forward-Education/pxt-openscied/main/tutorials/assets/pairmicrobitGIF.webp"  alt="Pairing gif" style="display: block; width: 60%; margin:auto;">

## Download

1. Select ``|Download|`` to download the code to the micro:bit.
2. When the download finishes, the micro:bit shows **1**, the radio channel.

Unplug the micro:bit and repeat the download for the second micro:bit. Then test them: press A on one micro:bit and check that the other one shows "A" and plays the sound.

```template
// Button/radio-activated sound source: OpenSciEd's program (S28066-52836-75488-58623) as is. Load it on both micro:bits.
// A = send "A" by radio (the other micro:bit shows it and plays the sound). B = show "B" and play the sound here.
// In Blocks the variable shows as myradiochannel (OpenSciEd's project names it my-radio-channel).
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
