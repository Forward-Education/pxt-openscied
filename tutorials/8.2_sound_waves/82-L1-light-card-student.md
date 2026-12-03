# 8.2 L1 card C: Light

## Ideas to try (besides your own)

* Measure the ambient light in an area or measure the brightness of a light source
* Program a device to go to sleep when light levels drop
* Set an alarm to wake you up in the morning using daylight

```template

basic.forever(function () {
    if (input.lightLevel() > 100) {
        basic.showLeds(`
            # . # . #
            . # # # .
            # # # # #
            . # # # .
            # . # . #
            `)
    } else {
        basic.clearScreen()
    }
})
```
