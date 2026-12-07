# 8.2 L10: Compare computer languages

## Compare Computer Languages @showdialog

**On your own**

Compare Blocks to 1 script-based language: JavaScript or Python.

## Compare the languages

This is the original version of the Sound Generator 1 Code. Its comments have labels: Documentation, Variable, Loop and Mathematical operation.

1. Select **Done** to open the code in the editor.
2. Locate the bar at the top and change it from Blocks to JavaScript or Python. Switch back to Blocks whenever you want to compare.
3. Use the labels to identify which parts of Blocks correspond to the script-based language. In Blocks, select the comment icon on a block to see its label.
4. Describe what those parts do: type your description after each label.

```template

input.onButtonPressed(Button.A, function () {
    basic.showString("A")
    // Variable:
    v = 250
    // Loop:
    for (let index = 0; index < 3; index++) {
        // Documentation: Maximum volume is 255.
        music.setVolume(v)
        // Documentation: Hz stands for Hertz, which is the unit of measurement
        // for frequency, specifically cycles per second.
        music.ringTone(262)
        basic.pause(500)
        music.stopAllSounds()
        basic.pause(200)
        // Mathematical operation:
        v = v / 2
    }
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    basic.showString("B")
    music.setVolume(150)
    // Variable:
    f = 200
    // Loop:
    for (let index = 0; index < 4; index++) {
        music.ringTone(f)
        basic.pause(500)
        music.stopAllSounds()
        basic.pause(200)
        // Mathematical operation:
        f = f * 2
    }
    basic.clearScreen()
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showString("?")
    music.setVolume(150)
    // Loop:
    for (let index = 0; index < 5; index++) {
        // Documentation: Pick a random integer in this range.
        // Mathematical operation:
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
