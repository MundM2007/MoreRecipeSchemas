// requires: divinerpg

const $BlockMatchTest = Java.loadClass("net.minecraft.world.level.levelgen.structure.templatesystem.BlockMatchTest")
//const $BlockState = Java.loadClass("net.minecraft.world.level.block.state.BlockState")
//const $SimpleStateProvider = Java.loadClass("net.minecraft.world.level.levelgen.feature.stateproviders.SimpleStateProvider")

ServerEvents.recipes(event => {
    event.recipes.divinerpg.arcanium_extractor(
        Item.of("minecraft:warped_stem"),
        Item.of("minecraft:crimson_stem"),
        0,
        400
    )
    event.recipes.divinerpg.fire_conversion(
        Item.of("minecraft:stick"),
        $BlockMatchTest("divinerpg:enchanted_flame")
    )
        .outputItem("blaze_rod")
        //.outputState() idk how to get a BlockStateProvider ? anybody
        //.advancement(<id>) //.advancementCriteria(<string>)
    event.recipes.divinerpg.infusion_table(
        "minecraft:diamond_sword",
        "minecraft:iron_sword",
        "#c:gems/diamond"
    )
    event.recipes.divinerpg.maul_smashing(
        "minecraft:grass_block",
        "#minecraft:dirt",
        "#minecraft:animals_spawnable_on" //requiredBaseBlock requires a tag with #
    )//.requiredBaseBlock(<block>)
})