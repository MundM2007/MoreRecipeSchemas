// requires: cobblegengalore
ServerEvents.recipes(event => {
    event.recipes.cobblegengalore.blockgen(
        "minecraft:oak_log",
        "minecraft:diamond_block",
        "minecraft:gold_block",
        "minecraft:oak_wood"
    ).speed(10)//.consumeLeft()//.consumeRight()//.comsumeBoth()
})