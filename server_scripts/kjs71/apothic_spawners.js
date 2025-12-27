// requires: apothic_spawners
const $StatModifier = Java.loadClass("dev.shadowsoffire.apothic_spawners.modifiers.StatModifier");
const $Integer = Java.loadClass("java.lang.Integer")

ServerEvents.recipes(event => {
    event.recipes.apothic_spawners.spawner_modifier(
        [$StatModifier("apothic_spawners:spawn_count", $Integer.valueOf("2"))],
        "minecraft:grass_block",
    ).offhand("minecraft:dirt").consumeOffhand()
})