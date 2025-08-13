// requires: pneumaticcraft

const $AmadronIngredient = Java.loadClass("me.desht.pneumaticcraft.api.crafting.AmadronTradeResource")
const $TemperatureRange = Java.loadClass("me.desht.pneumaticcraft.api.crafting.TemperatureRange");

function AmadronIngredient(item){
    return $AmadronIngredient["of(net.minecraft.world.item.ItemStack)"](Item.of(item));
}

ServerEvents.recipes(event => {
    event.recipes.pneumaticcraft.amadron(
        AmadronIngredient("minecraft:diamond"),
        AmadronIngredient("minecraft:emerald"),
        "kubejs:pneumaticcraft/amadron/emerald_to_diamond",
    )
    event.recipes.pneumaticcraft.assembly_drill(
        "minecraft:cobblestone",
        "#c:stones"
    )
    event.recipes.pneumaticcraft.explosion_crafting(
        [ "64x minecraft:coal"],
        "2x minecraft:diamond",
        20
    )
    event.recipes.pneumaticcraft.fluid_mixer(
        "1000x minecraft:water",
        "100x minecraft:lava",
        1,
        10
    ).itemOutput("32x minecraft:stone").fluidOutput("100x minecraft:water")
    event.recipes.pneumaticcraft.heat_frame_cooling(
        "minecraft:beacon",
        "minecraft:diamond_block",
        1273,
    )
    event.recipes.pneumaticcraft.heat_properties("minecraft:diamond_block")
        .transforms({hot: "minecraft:netherite_block", cold: "minecraft:emerald_block"})
        .heatCapacity(10000)
        .temperature(300)
        .thermalResistance(1000)
        .description("is written in ()")
    event.recipes.pneumaticcraft.pressure_chamber(
        ["minecraft:diamond", "10x minecraft:coal"],
        ["4x minecraft:coal_block", "4x minecraft:tnt"],
        4.5
    )
    event.recipes.pneumaticcraft.refinery(
        ["1000x milk", "10x minecraft:lava"],
        "100x #c:water"
    ).temperature($TemperatureRange.of(273, 323))
    event.recipes.pneumaticcraft.thermo_plant(
        {item_output: "10x minecraft:dirt", fluid_output: "1000x minecraft:water"},
        {item: "minecraft:grass_block", fluid: "100x minecraft:lava"}
    )
        .temperature($TemperatureRange.of(273, 323))
        .pressure(3.0)
        .speed(0.5)
        .exothermic()
});

