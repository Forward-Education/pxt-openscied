# 8.2 L11: Example crossover code (teacher reference)

## Before you start

This is OpenSciEd's **Example Crossover Code** for the Lesson 11 Crossover Redesign Investigation: two possible coding approaches to fully working code, using the conditionals on slide O. In both, inside the loops for button B and the logo, notes below 200 Hz go to the external speaker (the subwoofer) and the others go to the built-in speaker.

Students' code does not need to look like this.

## Example A: button B

Example A uses configuration A on slide O: two **if** blocks. The test goes inside the loop, just before ``||music:ring tone||``, so the speaker is chosen again for every note.

#### ~ tutorialhint

```blocks
let f = 0
input.onButtonPressed(Button.B, function () {
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    basic.showString("B")
    music.setVolume(255)
    f = 40
    for (let index = 0; index < 8; index++) {
        if (f < 200) {
            music.setBuiltInSpeakerEnabled(false)
            pins.setAudioPinEnabled(true)
        }
        if (f >= 200) {
            music.setBuiltInSpeakerEnabled(true)
            pins.setAudioPinEnabled(false)
        }
        music.ringTone(f)
        basic.pause(200)
        music.stopAllSounds()
        basic.pause(100)
        f = f * 2
    }
    basic.clearScreen()
})
```

## Example A: logo

In the logo loop, the test goes after ``||variables:set f||`` and before ``||music:ring tone||``.

#### ~ tutorialhint

```blocks
let f = 0
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.setBuiltInSpeakerEnabled(false)
    pins.setAudioPinEnabled(true)
    basic.showString("?")
    music.setVolume(255)
    for (let index = 0; index < 6; index++) {
        // Pick a random integer in this range.
        f = randint(40, 1000)
        if (f < 200) {
            music.setBuiltInSpeakerEnabled(false)
            pins.setAudioPinEnabled(true)
        }
        if (f >= 200) {
            music.setBuiltInSpeakerEnabled(true)
            pins.setAudioPinEnabled(false)
        }
        music.ringTone(f)
        basic.pause(randint(50, 500))
        music.stopAllSounds()
    }
    basic.clearScreen()
})
```

## Example B: if / else if

Example B uses configuration C on slide O: **if / else if**, in the same places.

#### ~ tutorialhint

```blocks
let f = 0
input.onButtonPressed(Button.B, function () {
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    basic.showString("B")
    music.setVolume(255)
    f = 40
    for (let index = 0; index < 8; index++) {
        if (f < 200) {
            music.setBuiltInSpeakerEnabled(false)
            pins.setAudioPinEnabled(true)
        } else if (f >= 200) {
            music.setBuiltInSpeakerEnabled(true)
            pins.setAudioPinEnabled(false)
        }
        music.ringTone(f)
        basic.pause(200)
        music.stopAllSounds()
        basic.pause(100)
        f = f * 2
    }
    basic.clearScreen()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.setBuiltInSpeakerEnabled(false)
    pins.setAudioPinEnabled(true)
    basic.showString("?")
    music.setVolume(255)
    for (let index = 0; index < 6; index++) {
        // Pick a random integer in this range.
        f = randint(40, 1000)
        if (f < 200) {
            music.setBuiltInSpeakerEnabled(false)
            pins.setAudioPinEnabled(true)
        } else if (f >= 200) {
            music.setBuiltInSpeakerEnabled(true)
            pins.setAudioPinEnabled(false)
        }
        music.ringTone(f)
        basic.pause(randint(50, 500))
        music.stopAllSounds()
    }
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
2. When the download finishes, the micro:bit shows a heart.

Test it at a station: the low notes in B and the logo play on the external speaker, and the higher notes play on the built-in speaker.

```template
// L11 end state (crossover): OpenSciEd's Example A from the Example Crossover Code teacher reference (configuration A on slide O: two ifs).
// Inside the B and logo loops: f < 200 goes to the external speaker, f >= 200 to the built-in speaker. Volume comment corrected to 255.
input.onButtonPressed(Button.A, function () {
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    basic.showString("A")
    v = 255
    for (let index = 0; index < 3; index++) {
        // Maximum volume is 255.
        music.setVolume(v)
        // Hz stands for Hertz, which is the unit of measurement
        // for frequency, specifically cycles per second.
        music.ringTone(100)
        basic.pause(200)
        music.stopAllSounds()
        basic.pause(500)
        v = v / 2
    }
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    basic.showString("B")
    music.setVolume(255)
    f = 40
    for (let index = 0; index < 8; index++) {
        if (f < 200) {
            music.setBuiltInSpeakerEnabled(false)
            pins.setAudioPinEnabled(true)
        }
        if (f >= 200) {
            music.setBuiltInSpeakerEnabled(true)
            pins.setAudioPinEnabled(false)
        }
        music.ringTone(f)
        basic.pause(200)
        music.stopAllSounds()
        basic.pause(100)
        f = f * 2
    }
    basic.clearScreen()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    music.setBuiltInSpeakerEnabled(false)
    pins.setAudioPinEnabled(true)
    basic.showString("?")
    music.setVolume(255)
    for (let index = 0; index < 6; index++) {
        // Pick a random integer in this range.
        f = randint(40, 1000)
        if (f < 200) {
            music.setBuiltInSpeakerEnabled(false)
            pins.setAudioPinEnabled(true)
        }
        if (f >= 200) {
            music.setBuiltInSpeakerEnabled(true)
            pins.setAudioPinEnabled(false)
        }
        music.ringTone(f)
        basic.pause(randint(50, 500))
        music.stopAllSounds()
    }
    basic.clearScreen()
})
let f = 0
let v = 0
basic.showIcon(IconNames.Heart)
```
