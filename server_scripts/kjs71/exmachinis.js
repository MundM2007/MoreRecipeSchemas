// requires: exmachinis

const $IngredientStack = Java.loadClass('net.permutated.exmachinis.util.IngredientStack')

function IngredientStack(ingredient, amount) {
    return new $IngredientStack(Ingredient.of(ingredient), amount)
}

ServerEvents.recipes(event => {
    event.recipes.exmachinis.compacting(
        "minecraft:iron_ingot",
        IngredientStack("#c:nuggets/iron", 9)
    )
})