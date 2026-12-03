# 8.2 L10: Sound generator 1 code

## Analyze and Interpret Sound Generator 1 Code

**In your notebook**

Identify the blocks of code in the Sound Generator 1 code tutorial that produced the sounds you heard.

Brainstorm modifications you could make to the code to produce different sounds.

## Modify and Test Sound Generator 1 Code

**On your own**

Modify the code using your ideas.

Test your modifications using the virtual interface.

Press the A and B buttons or logo in the MakeCode simulator.

```template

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
