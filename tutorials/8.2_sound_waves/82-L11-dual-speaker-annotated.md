# 8.2 L11: Dual-speaker system code, sample annotations (teacher reference)

## Before you start

This is the dual-speaker system code with the **sample annotations** from the Lesson 11 Teacher Edition, written as comments. Use it as your guide for the Scientists Circle on slides K to M. Project your own copy of the students' dual-speaker system code tutorial and add comments as the class answers.

In Blocks, select a block's comment icon to see its comment.

## Sample annotations (slide K)

The two blocks at the top of each event choose the speaker. ``||music:set built-in speaker||`` turns the micro:bit's own speaker on or off; ``||pins:set audio pin enabled||`` sends the audio signal to the pins for the external speaker, or stops it. Both are needed. The comment is on the first of the two blocks.

#### ~ tutorialhint

```blocks
let v = 0
input.onButtonPressed(Button.A, function () {
    // Turns on built-in speaker and turns off external.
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

## Sample Button B crossover location (slide M)

The crossover switch starts at the top of the green loop, just before ``||music:ring tone||``, so the speaker is chosen again for every note.

#### ~ tutorialhint

```blocks
let f = 0
input.onButtonPressed(Button.B, function () {
    // Turns on built-in speaker and turns off external.
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    basic.showString("B")
    music.setVolume(255)
    f = 40
    for (let index = 0; index < 8; index++) {
        // Start crossover switch/split (just before this block).
        music.ringTone(f)
        basic.pause(200)
        music.stopAllSounds()
        basic.pause(100)
        f = f * 2
    }
    basic.clearScreen()
})
```

## Sample Logo crossover location (slide M)

In the logo loop, the switch goes after ``||variables:set f||`` and just before ``||music:ring tone||``. At the top of the loop it would use the previous value of f.

#### ~ tutorialhint

```blocks
let f = 0
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    // Turns off built-in speaker and turns on external.
    music.setBuiltInSpeakerEnabled(false)
    pins.setAudioPinEnabled(true)
    basic.showString("?")
    music.setVolume(255)
    for (let index = 0; index < 6; index++) {
        // Pick a random integer in this range.
        f = randint(40, 1000)
        // Start crossover switch/split (just before this block).
        music.ringTone(f)
        basic.pause(randint(50, 500))
        music.stopAllSounds()
    }
    basic.clearScreen()
})
```

```template
input.onButtonPressed(Button.A, function () {
    // Turns on built-in speaker and turns off external.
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
    // Turns on built-in speaker and turns off external.
    music.setBuiltInSpeakerEnabled(true)
    pins.setAudioPinEnabled(false)
    basic.showString("B")
    music.setVolume(255)
    f = 40
    for (let index = 0; index < 8; index++) {
        // Start crossover switch/split (just before this block).
        music.ringTone(f)
        basic.pause(200)
        music.stopAllSounds()
        basic.pause(100)
        f = f * 2
    }
    basic.clearScreen()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    // Turns off built-in speaker and turns on external.
    music.setBuiltInSpeakerEnabled(false)
    pins.setAudioPinEnabled(true)
    basic.showString("?")
    music.setVolume(255)
    for (let index = 0; index < 6; index++) {
        // Pick a random integer in this range.
        f = randint(40, 1000)
        // Start crossover switch/split (just before this block).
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
