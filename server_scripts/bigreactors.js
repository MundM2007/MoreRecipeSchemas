// requires: bigreactors

ServerEvents.recipes(event => {
    event.recipes.bigreactors.fluidizerfluidmixing(
        Fluid.of("bigreactors:steam", 1000),
        Fluid.of("minecraft:water", 1000),
        Fluid.of("minecraft:lava", 10)
    )
    event.recipes.bigreactors.fluidizersolid(
        Fluid.of("minecraft:water", 1000),
        {ingredient: "minecraft:crying_obsidian", count: 2}
    )
    event.recipes.bigreactors.fluidizersolidmixing(
        Fluid.of("minecraft:lava"),
        {ingredient: "minecraft:cobblestone", count: 2},
        {ingredient: "minecraft:gravel", count: 1}
    )
    event.recipes.bigreactors.reprocessor(
        "minecraft:iron_ingot",
        {ingredient: "#c:nuggets/iron", count: 9},
        Fluid.of("minecraft:lava", 10)
    )
})
