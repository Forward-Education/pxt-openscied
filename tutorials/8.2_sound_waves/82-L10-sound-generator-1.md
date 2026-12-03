# 8.2 L10: Sound generator 1 (teacher setup)

## Before you start

This is the **Sound Generator 1** program for the Lesson 10 micro:bit Sound Comparison. You download it to one micro:bit for each pair of students. Each micro:bit runs on a charged CHARGE pack.

**A** plays the same pitch at lower and lower volumes. **B** plays the same volume at higher and higher pitches. The **logo** plays 5 random pitches.

The next steps explain each part of the program. The last steps download it to the micro:bit. You do not need to change any code.

## On start

``||basic:on start||`` turns on the built-in speaker and shows a heart.

#### ~ tutorialhint

```blocks
music.setBuiltInSpeakerEnabled(true)
basic.showIcon(IconNames.Heart)
```

## Button A: volume

**A** plays 262 Hz three times. The volume starts at 250 and halves each time. The maximum volume is 255.

#### ~ tutorialhint

```blocks
let v = 0
input.onButtonPressed(Button.A, function () {
    basic.showString("A")
    v = 250
    for (let index = 0; index < 3; index++) {
        // Maximum volume is 255.
        music.setVolume(v)
        // Hz stands for Hertz, which is the unit of measurement
        // for frequency, specifically cycles per second.
        music.ringTone(262)
        basic.pause(500)
        music.stopAllSounds()
        basic.pause(200)
        v = v / 2
    }
    basic.clearScreen()
})
```

## Button B: pitch

**B** plays four notes at volume 150. The pitch starts at 200 Hz and doubles each time, up to 1600 Hz.

#### ~ tutorialhint

```blocks
let f = 0
input.onButtonPressed(Button.B, function () {
    basic.showString("B")
    music.setVolume(150)
    f = 200
    for (let index = 0; index < 4; index++) {
        music.ringTone(f)
        basic.pause(500)
        music.stopAllSounds()
        basic.pause(200)
        f = f * 2
    }
    basic.clearScreen()
})
```

## Logo: random pitches

The **logo** shows "?" and plays 5 short random pitches between 40 and 1000 Hz.

#### ~ tutorialhint

```blocks
let f = 0
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showString("?")
    music.setVolume(150)
    for (let index = 0; index < 5; index++) {
        // Pick a random integer in this range.
        f = randint(40, 1000)
        music.ringTone(f)
        basic.pause(50)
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

Unplug the micro:bit and repeat the download for each micro:bit. Make sure each CHARGE pack is fully charged.

```template
// Sound Generator 1: OpenSciEd's program (_7P0Yz080uUUq) as is. Built-in speaker, micro:bit on CHARGE (one per pair).
// A = 262 Hz, volume halves 3 times. B = volume 150, pitch doubles 4 times (200-1600 Hz). Logo = 5 random pitches.

input.onButtonPressed(Button.A, function () {
    basic.showString("A")
    v = 250
    for (let index = 0; index < 3; index++) {
        // Maximum volume is 255.
        music.setVolume(v)
        // Hz stands for Hertz, which is the unit of measurement
        // for frequency, specifically cycles per second.
        music.ringTone(262)
        basic.pause(500)
        music.stopAllSounds()
        basic.pause(200)
        v = v / 2
    }
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showString("B")
    music.setVolume(150)
    f = 200
    for (let index = 0; index < 4; index++) {
        music.ringTone(f)
        basic.pause(500)
        music.stopAllSounds()
        basic.pause(200)
        f = f * 2
    }
    basic.clearScreen()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showString("?")
    music.setVolume(150)
    for (let index = 0; index < 5; index++) {
        // Pick a random integer in this range.
        f = randint(40, 1000)
        music.ringTone(f)
        basic.pause(50)
        music.stopAllSounds()
    }
    basic.clearScreen()
})
let f = 0
let v = 0
music.setBuiltInSpeakerEnabled(true)
basic.showIcon(IconNames.Heart)
```
