// requires: apothic_enchanting
const $Stats = Java.loadClass("dev.shadowsoffire.apothic_enchanting.table.EnchantingStatRegistry$Stats")

ServerEvents.recipes(event => {
    event.recipes.apothic_enchanting.infusion(
        "minecraft:grass_block",
        "#minecraft:dirt",
        new $Stats(10, 10, 10, 10, 10)
    ).maxRequirements(new $Stats(20, 20, 20, 20, 20))
});