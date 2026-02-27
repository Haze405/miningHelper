namespace miningHelper {
    export function stripMineForward(): void {
        player.execute("fill ~ ~1 ~ ~ ~ ~10 air destroy");
    }


    export function crossMine(): void {
        
        player.execute("fill ~ ~1 ~ ~ ~ ~-10 air destroy");
        player.execute("fill ~ ~1 ~ ~ ~ ~10 air destroy");
        player.execute("fill ~ ~1 ~ ~10 ~ ~ air destroy");
        player.execute("fill ~ ~1 ~ ~-10 ~ ~ air destroy");
    }
    export function instantTNTLine(): void {
        for (let i = -1; i < 30; i++) {
            let tntpos = positions.add(player.position(), pos(0, 0, (i * 2) + 2));
            blocks.place(TNT, tntpos);
            blocks.place(REDSTONE_BLOCK, positions.add(tntpos, pos(0, 1, 0))); 
        }
    }


    export function equipMiningKit(): void {
        player.execute("effect @s night_vision 99999 1 true");
        player.execute("give @s diamond_pickaxe 1 0 {\"minecraft:can_destroy\":{\"blocks\":[\"stone\"]}}");
        player.execute("enchant @s efficiency 100");
        player.execute("enchant @s unbreaking 3");
    }

    export function autoTorch(): void {
       
            blocks.place(TORCH, positions.add(player.position(), pos(0, 0, -2)));
        
    }
}

player.onChat("mine", function () {
    miningHelper.stripMineForward();
});

player.onChat("crossmine", function () {
    miningHelper.crossMine();
});

player.onChat("boom", function () {
    miningHelper.instantTNTLine();
});

player.onChat("kit", function () {
    miningHelper.equipMiningKit();
});

player.onTravelled(WALK, function () {
    miningHelper.autoTorch();
});
player.say("In chat, enter a mining commmand: 'mine', 'crossmine', 'boom', and 'kit'")
