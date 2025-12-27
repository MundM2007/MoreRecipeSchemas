// requires: evilcraft

const $WeatherType = Java.loadClass("org.cyclops.evilcraft.core.weather.WeatherType")

ServerEvents.recipes(event => {
    event.recipes.evilcraft.blood_infuser(
        "minecraft:crimson_stem"
    )
        .inputItem("minecraft:warped_stem")
        .inputFluid("evilcraft:blood", 10000)
        .tier(2)
        .xp(100)
        .duration(400)
    event.recipes.evilcraft.environmental_accumulator(
        "#minecraft:logs",
        $WeatherType.RAIN,
        "#minecraft:logs",
        $WeatherType.CLEAR
    )
        .duration(200)
        .cooldown(12000) // 10 minutes
        .processingSpeed(2.0) // .speed
    //event.recipes.evilcraft.environmental_accumulator_biome_extract() // same arguments as above
})