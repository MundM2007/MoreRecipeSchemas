// requires: create

const $ProcessingOutput = Java.loadClass("com.simibubi.create.content.processing.recipe.ProcessingOutput")
const $FluidIngredient = Java.loadClass("com.simibubi.create.foundation.fluid.FluidIngredient")

function CreateChancedOutput(item, chance){
    item = Item.of(item)
    return $ProcessingOutput["(net.minecraft.world.item.Item,int,float)"](item.id, item.count, chance)
}


ServerEvents.recipes(event => {
    event.recipes.create.compacting(
        [
            CreateChancedOutput("minecraft:grass_block", 0.5)
        ],
        [
            $FluidIngredient.fromFluidStack(Fluid.water(500)), // https://github.com/Creators-of-Create/Create/blob/mc1.21.1/dev/src/main/java/com/simibubi/create/foundation/fluid/FluidIngredient.java
            Ingredient.of("#minecraft:dirt")
        ]
    ).processingTime(1000)
    
    event.recipes.create.mechanical_crafting(
        "2x minecraft:grass_block",
        [
            " G ",
            "GSG",
            " D "
        ],
        {
            "G": "minecraft:short_grass",
            "S": "minecraft:wheat_seeds",
            "D": "minecraft:dirt"
        }
    )//.noMirror()

    /* sequenced assembly currently broken, but mainly because of idk how to input the recipes
    event.recipes.create.sequenced_assembly(
        [
            CreateChancedOutput("create:precision_mechanism", 120),
            CreateChancedOutput("create:golden_sheet", 8),
            CreateChancedOutput("create:andesite_alloy", 8),
            CreateChancedOutput("create:cogwheel", 5),
            CreateChancedOutput("minecraft:gold_nugget", 3),
            CreateChancedOutput("create:shaft", 2),
            CreateChancedOutput("create:crushed_raw_gold", 2),
            CreateChancedOutput("minecraft:iron_ingot", 1),
            CreateChancedOutput("minecraft:clock", 1)
        ],
        "create:incomplete_precision_mechanism",
        "#c:plates/gold",
        [
            //?
        ],
        5
    )*/
})