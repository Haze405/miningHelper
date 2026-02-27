namespace miningHelper {
    export function stripMineForward(): void {
        // replaces a 1x2 for 10 blocks north with air
        player.execute("fill ~ ~1 ~ ~ ~ ~10 air destroy");
    }


    export function crossMine(): void {
        // replaces a 1x2s for 10 blocks north, south, east, and west of the player with air
        player.execute("fill ~ ~1 ~ ~ ~ ~-10 air destroy");
        player.execute("fill ~ ~1 ~ ~ ~ ~10 air destroy");
        player.execute("fill ~ ~1 ~ ~10 ~ ~ air destroy");
        player.execute("fill ~ ~1 ~ ~-10 ~ ~ air destroy");
    }
    export function instantTNTLine(): void {
        // creates a line of tnt with redstone on it for every 2 block north of the player
        for (let i = -1; i < 30; i++) {
            let tntpos = positions.add(player.position(), pos(0, 0, (i * 2) + 2));
            blocks.place(TNT, tntpos);
            blocks.place(REDSTONE_BLOCK, positions.add(tntpos, pos(0, 1, 0)));
        }
    }


    export function equipMiningKit(): void {
        // gives the player an enchanted diamond pickaxe and night vision
        player.execute("effect @s night_vision 99999 1 true");
        player.execute("give @s diamond_pickaxe 1 0 {\"minecraft:can_destroy\":{\"blocks\":[\"stone\"]}}");
        player.execute("enchant @s efficiency 5");
        player.execute("enchant @s unbreaking 3");
    }

    export function autoTorch(): void {
        // automatically places a torch behind the player
        blocks.place(TORCH, positions.add(player.position(), pos(0, 0, -2)));

    }
}


// chat event handlers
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
//tutorial
player.say("In chat, enter a mining commmand: 'mine', 'crossmine', 'boom', and 'kit'")
