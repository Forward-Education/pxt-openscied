# 8.2 L11: Dual-speaker system code

## Analyze and Interpret Code @showdialog

**With a partner**

This is the code on the micro:bits in the dual-speaker systems.

## Answer the questions by annotating the code

1. Select **Done** to open the code in the editor.
2. Examine the block-based dual-speaker system code. Identify which part(s) of the code determine which speaker is used to produce sound. Add a comment to each of those parts that says what it does.
3. Brainstorm ways to modify the code to simulate a crossover. Add a comment where you would change the code, with your idea.

To add a comment, right-click a block and choose **Add Comment**. Your annotated code stays saved in MakeCode on this device. Keep it for the class discussion and the next class.

```template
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
