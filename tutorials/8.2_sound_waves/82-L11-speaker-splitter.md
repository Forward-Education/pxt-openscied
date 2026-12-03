# 8.2 L11: Dual-speaker system (teacher setup)

## Before you start

This is the **dual-speaker system** program for Lesson 11 (OpenSciEd's program). You download it to the micro:bits for the two Day 1 Dual-speaker Demonstrations and to each Day 2 Crossover Redesign Investigation station. The external amplified speaker connects to P0, 3V and GND with alligator clips. Keep the micro:bit plugged into the computer: it powers the micro:bit and the speaker.

**A** and **B** play through the built-in speaker. The **logo** plays through the external speaker.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## Button A

The first two blocks choose the speaker: ``||music:set built-in speaker||`` turns the micro:bit's own speaker on or off, and ``||pins:set audio pin enabled||`` turns the sound on P0 (the external speaker) on or off. **A** turns the built-in speaker on and the pin off. Then it plays 100 Hz three times, halving the volume each time.

#### ~ tutorialhint

```blocks
let v = 0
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
```

## Button B

**B** also uses the built-in speaker. It plays 8 notes, starting at 40 Hz and doubling each time. Listen for the low notes the built-in speaker can hardly play.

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
        music.ringTone(f)
        basic.pause(200)
        music.stopAllSounds()
        basic.pause(100)
        f = f * 2
    }
    basic.clearScreen()
})
```

## Logo

The **logo** turns the built-in speaker off and the pin on, so it plays through the external speaker. It plays 6 random pitches between 40 and 1000 Hz, each for a random length of time.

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

Test it: A and B play on the built-in speaker, and the logo plays on the external speaker. Repeat the download for each micro:bit you need.

```template
// L11 starter (dual-speaker system): micro:bit on USB, Speaker:bit on P0 / 3V / GND with alligator clips.
// OpenSciEd's program (S02806-81271-29904-78428) as is, except one comment: "Maximum volume is 500." now says 255.
// A and B play through the built-in speaker; the logo plays through the external speaker on P0.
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
