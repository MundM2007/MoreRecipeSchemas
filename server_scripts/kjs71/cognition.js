// requires: cognition
ServerEvents.recipes(event => {
    event.recipes.cognition.emptying(
        "minecraft:oak_log",
        "#minecraft:mangrove_logs",
        "cognition:oak_log_from_mangrove"
    ).mBGain(10)//.gain(10)//.withoutResultStack()
    event.recipes.cognition.filling(
        "minecraft:mangrove_log",
        "#minecraft:oak_logs",
        "cognition:mangrove_log_from_oak"
    ).cost(10)
    event.recipes.cognition.infecting(
        "8x minecraft:oak_planks",
        "#minecraft:oak_logs",
        "cognition:oak_planks_from_oak_logs"
    ).infectionCount(2)
    event.recipes.cognition.molecular_metamorphosis(
        "minecraft:diamond",
        "minecraft:coal",
        "minecraft:charcoal",
        "#minecraft:planks",
        "cognition:diamond_from_coal"
    ).time(400).xpCost(55) // 5 Levels, .cost(55) also possible
})