//% color="#4B0082" weight=100 icon="\uf0b2"
//% groups='["Proximity Rise"]'
namespace proximityRise {
    let risingBlocks: Sprite[] = [];

    /**
     * Create a proximity trigger that makes a hidden block rise when the player gets close.
     * Perfect for secret platforms like in Seven Seas.
     */
    //% block="on proximity trigger for $triggerSprite || distance $distance px"
    //% blockId=proximity_rise_block
    //% group="Proximity Rise"
    //% weight=100
    //% distance.defl=40
    export function onProximityTrigger(triggerSprite: Sprite, distance: number, handler: () => void) {
        game.onUpdate(function () {
            if (!triggerSprite || triggerSprite.flags & sprites.Flag.Destroyed) return;

            // Check distance to player (or any other sprite you want)
            const player = game.currentScene().spritesByKind(SpriteKind.Player)[0];
            if (!player) return;

            const dx = player.x - triggerSprite.x;
            const dy = player.y - triggerSprite.y;
            if (Math.sqrt(dx * dx + dy * dy) < distance) {
                if (risingBlocks.indexOf(triggerSprite) === -1) {
                    risingBlocks.push(triggerSprite);
                    handler();
                    // Make it rise smoothly
                    triggerSprite.vy = -60; // adjust speed as needed
                    triggerSprite.setFlag(SpriteFlag.Ghost, false); // make visible if hidden
                }
            }
        });
    }

    /**
     * Make a block/platform invisible at start (use in on start)
     */
    //% block="hide block $sprite"
    //% group="Proximity Rise"
    export function hideBlock(sprite: Sprite) {
        sprite.setFlag(SpriteFlag.Ghost, true);
        sprite.setFlag(SpriteFlag.Invisible, true);
    }

    /**
     * Stop a block from rising
     */
    //% block="stop rising $sprite"
    //% group="Proximity Rise"
    export function stopRising(sprite: Sprite) {
        sprite.vy = 0;
        const idx = risingBlocks.indexOf(sprite);
        if (idx !== -1) risingBlocks.removeAt(idx);
    }
}
