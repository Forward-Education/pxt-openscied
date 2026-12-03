# 8.2 L10: Sound generator 2 code

## Modify and Test Sound Generator 2 Code

**On your own**

Modify different wave characteristics in the code.

Test your modifications using the virtual interface.

Press A, B, A+B (the wave you modify) or the logo in the MakeCode simulator.

Record what you discover in your notebook.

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
input.onButtonPressed(Button.AB, function () {
    // Sets the volume to the maximum, so the sound wave plays at full volume after any other button.
    music.setVolume(255)
    music.play(music.createSoundExpression(WaveShape.Sine, 2184, 1, 255, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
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
