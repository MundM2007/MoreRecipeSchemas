// requires: apotheosis
const $Purity = Java.loadClass("dev.shadowsoffire.apotheosis.socket.gem.Purity");
const $SalvagingRecipe = Java.loadClass("dev.shadowsoffire.apotheosis.affix.salvaging.SalvagingRecipe$OutputData");

function SalvagingResult(item, min, max){
    return new $SalvagingRecipe["(net.minecraft.world.item.ItemStack,int,int)"](Item.of(item), min, max)
}


ServerEvents.recipes(event => {
    event.recipes.apotheosis.add_sockets(
        "minecraft:gold_ingot",
        1
    )
    event.recipes.apotheosis.basic_gem_cutting(
        "minecraft:diamond",
        "minecraft:gold_ingot",
        ['apotheosis:gem[apotheosis:gem="apotheosis:core/lunar",apotheosis:purity="cracked"]'],
        ["4x minecraft:coal"],
        ["minecraft:iron_ingot", "minecraft:oak_log"]
    )
    event.recipes.apotheosis.purity_upgrade(
        $Purity.NORMAL,
        "minecraft:gold_ingot",
        "minecraft:diamond",
    )
    event.recipes.apotheosis.reforging(
        "uncommon",
        100,
        50,
        1000,
        "apotheosis:simple_reforging_table"
    )
    event.recipes.apotheosis.salvaging(
        "minecraft:diamond",
        [
            SalvagingResult("minecraft:gold_ingot", 0, 1),
            SalvagingResult("minecraft:coal", 1, 4)
        ]
    )
    event.recipes.apotheosis.sized_upgrade_recipe(
        "minecraft:gold_ingot",
        "minecraft:diamond",
        "minecraft:iron_ingot",
        "4x minecraft:coal"
    )
})