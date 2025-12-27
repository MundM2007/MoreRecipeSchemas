// requires: extendedcrafting

const $ExtendedCrafting_IngredientWithCount = Java.loadClass("com.blakebr0.cucumber.crafting.ingredient.IngredientWithCount")

function ExtendedCrafting_IngredientWithCount(item, count) {
    return new $ExtendedCrafting_IngredientWithCount.of(Ingredient.of(item), count)
}

ServerEvents.recipes(event => {
    event.recipes.extendedcrafting.combination(
        "minecraft:acacia_boat",
        "minecraft:acacia_planks",
        ["minecraft:stick", "minecraft:acacia_slab", "minecraft:stick", "minecraft:acacia_slab", "minecraft:stick", "minecraft:acacia_slab", "minecraft:stick", "minecraft:acacia_slab"]
    )//.powerCost()//.powerRate()
    event.recipes.extendedcrafting.compressor(
        "minecraft:diamond",
        ExtendedCrafting_IngredientWithCount("#minecraft:coals", 100),
        "extendedcrafting:basic_catalyst"
    )//.powerCost()//.powerRate()
    event.recipes.extendedcrafting.shaped_ender_crafter(
        "extendedcrafting:ender_ingot_block",
        [
            "EEE",
            "EEE",
            "EEE"
        ],
        {
            E: "extendedcrafting:ender_ingot"
        }
    )//.craftingTime()
    event.recipes.extendedcrafting.shapeless_ender_crafter(
        "extendedcrafting:enhanced_ender_ingot_block",
        [
            "extendedcrafting:enhanced_ender_ingot",
            "extendedcrafting:enhanced_ender_ingot",
            "extendedcrafting:enhanced_ender_ingot",
            "extendedcrafting:enhanced_ender_ingot",
            "extendedcrafting:enhanced_ender_ingot",
            "extendedcrafting:enhanced_ender_ingot",
            "extendedcrafting:enhanced_ender_ingot",
            "extendedcrafting:enhanced_ender_ingot",
            "extendedcrafting:enhanced_ender_ingot"
        ],
    )//.craftingTime()
    event.recipes.extendedcrafting.shaped_flux_crafter(
        "extendedcrafting:ender_star_block",
        [
            "EEE",
            "EEE",
            "EEE"
        ],
        {
            E: "extendedcrafting:ender_star"
        }   
    )//.powerRequired()//.powerRate()
    event.recipes.extendedcrafting.shapeless_flux_crafter(
        "extendedcrafting:flux_star_block",
        [
            "extendedcrafting:flux_star",
            "extendedcrafting:flux_star",
            "extendedcrafting:flux_star",
            "extendedcrafting:flux_star",
            "extendedcrafting:flux_star",
            "extendedcrafting:flux_star",
            "extendedcrafting:flux_star",
            "extendedcrafting:flux_star",
            "extendedcrafting:flux_star"
        ]
    )//.powerRequired()//.powerRate()
    event.recipes.extendedcrafting.shaped_table(
        "extendedcrafting:nether_star_block",
        [
            "N   N",
            " N N ",
            "  N  ",
            " N N ",
            "N   N"
        ],
        {
            N: "minecraft:nether_star"
        }
    )//.tier() //minmum required table tier
    event.recipes.extendedcrafting.shapeless_table(
        "extendedcrafting:ultimate_singularity",
        [
            "extendedcrafting:the_ultimate_ingot",
            "extendedcrafting:the_ultimate_ingot",
            "extendedcrafting:the_ultimate_ingot",
            "extendedcrafting:the_ultimate_ingot",
            "extendedcrafting:the_ultimate_ingot",
            "extendedcrafting:the_ultimate_ingot",
            "extendedcrafting:the_ultimate_ingot",
            "extendedcrafting:the_ultimate_ingot",
            "extendedcrafting:the_ultimate_ingot",
            "extendedcrafting:the_ultimate_ingot"
        ]
    )//.tier() //minmum required table tier
})