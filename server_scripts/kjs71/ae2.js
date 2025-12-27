// requires: ae2

const $TransformCircumstance = Java.loadClass("appeng.recipes.transform.TransformCircumstance")

ServerEvents.recipes(event => {
    event.recipes.ae2.charger(
        "minecraft:grass_block",
        "minecraft:dirt"
    )
    event.recipes.ae2.entropy(
        {block: {id: "grass_block"}},
        {block: {id: "dirt"}}, 
        //"cool"
    ).cool()//.mode("cool")
    event.recipes.ae2.inscriber(
        "minecraft:diamond",
        ["#c:ingots/gold","#c:ingots/gold","#c:ingots/gold"]
    ).press()
    event.recipes.ae2.quartz_cutting(
        "minecraft:diamond",
        ["minecraft:gold_ingot", "#ae2:knife"]
    )
    event.recipes.ae2.transform(
        "minecraft:diamond",
        ["minecraft:gold_ingot", "minecraft:coal_block"]
    ).circumstance($TransformCircumstance.fluid("minecraft:lava"))//.circumstance($TransformCircumstance.explosion())
});