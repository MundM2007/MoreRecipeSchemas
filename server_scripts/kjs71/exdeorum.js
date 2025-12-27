// requires: exdeorum

const $BlockState = Java.loadClass('net.minecraft.world.level.block.state.BlockState')
const $BlockPredicate = Java.loadClass('thedarkcolour.exdeorum.recipe.BlockPredicate')

ServerEvents.recipes(event => {
    event.recipes.exdeorum.barrel_compost(
        100,
        "#c:cobblestones"
    )

    event.recipes.exdeorum.barrel_fluid_mixing(
        "magma_block",
        Fluid.lava(100),
        Fluid.of("minecraft:milk", 100)
    )//.consumeAdditive()

    event.recipes.exdeorum.barrel_fluid_transformation(
        "minecraft:milk",
        16776681, // FFFDE9 (255; 253; 233) -> 255 * 65536 + 253 * 256 + 233 = 16776681
        Fluid.water(100),
        $BlockPredicate.singleBlock("minecraft:snow_block")
    ).byproducts(
        [
            {
                "weight": 1,
                "value": "minecraft:snow"
            }
        ]
    ).duration(200)

    event.recipes.exdeorum.barrel_mixing(
        "stone",
        "#c:cobblestones",
        Fluid.of("lava", 10)
    )

    event.recipes.exdeorum.crook(
        "minecraft:short_grass",
        $BlockPredicate.blockTag("minecraft:dirt")
    ).chance(0.25) //.chance

    event.recipes.exdeorum.crucible_heat_source(
        1,
        $BlockPredicate.singleBlock("minecraft:magma_block")
    )

    event.recipes.exdeorum.hammer(
        "sand",
        1,
        "exdeorum:crushed_end_stone"
    )

    event.recipes.exdeorum.lava_crucible(
        Fluid.of("lava", 1000),
        "redstone_block"
    )

    event.recipes.exdeorum.sieve(
        "minecraft:oak_button",
        {type: "binomial", n: 1, p: 0.5}, // 1 try, 50% chance each try
        "minecraft:gravel",
        "exdeorum:netherite_mesh"
    ) //.byHandOnly() //.manualOnly()*/

    event.recipes.exdeorum.water_crucible(
        Fluid.water(100),
        "#c:cobblestones"
    )

})