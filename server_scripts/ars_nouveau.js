// requires: ars_nouveau
const $CrushOutput = Java.loadClass("com.hollingsworth.arsnouveau.common.crafting.recipes.CrushRecipe$CrushOutput")

ServerEvents.recipes(event => {
    // these are only some of the recipes supported, for more and all ars addons see the data files
    event.recipes.ars_nouveau.budding_conversion(
        "acacia_planks",
        "jungle_planks"
    )
    event.recipes.ars_nouveau.crush(
        [$CrushOutput("minecraft:dirt", 0.5, 1)],
        "minecraft:cobblestone"
    )//.skipBlockPlace()
    event.recipes.ars_nouveau.enchanting_apparatus(
        "minecraft:diamond",
        "minecraft:emerald",
        ["#minecraft:coals", "#c:ingots/gold"],
        10000
    )//.keepNbtOfReagent()
    event.recipes.ars_nouveau.enchantment(
        "minecraft:looting",
        ["minecraft:diamond"],
        1,
        //2000
    ).sourceCost(2000) //.source(2000)
    event.recipes.ars_nouveau.glyph(
        'ars_nouveau:glyph_ender_inventory',
        ["minecraft:ender_pearl", "minecraft:ender_eye", "minecraft:obsidian", "minecraft:obsidian"],
        81
    )
    event.recipes.ars_nouveau.imbuement(
        "gold_block",
        "minecraft:gold_ingot",
        ["minecraft:diamond", "minecraft:diamond"],
        500
    )
    event.recipes.ars_nouveau.scry_ritual(
        "#c:ores/silver",
        "#c:ores/silver"
    )
})