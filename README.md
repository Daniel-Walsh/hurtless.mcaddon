# Hurtless Addon

**Hurtless** helps you **hurt less** in your survival worlds, letting you reduce the damage you receive from the world and focus on exploration and creativity.

This lightweight Minecraft Bedrock Edition behavior pack applies a strong, permanent Resistance effect to all players, significantly reducing damage from mobs and other hostile sources. Combat becomes much less punishing, giving you the freedom to explore, build, and adventure without constant fear of death.

Perfect for:

- Relaxed survival playthroughs
- Massive building projects
- Exploration-focused realms or servers
- Anyone who wants to enjoy Minecraft's world with lower stakes

## Features

- ~60% damage reduction from mobs (Resistance IV by default)
- Effect is automatically applied and maintained (even after respawn or rare clears like milk)
- No visible particles for a clean experience
- Player vs. Player (PvP) damage is completely unaffected
- Fall damage, void, and other non-Resistance-affected sources remain normal

## Installation

1. Download the latest `.mcaddon` file from the [GitHub repository](https://github.com/Daniel-Walsh/hurtless.mcaddon).
2. Double-click the downloaded `.mcaddon` file (or open it directly in Minecraft Bedrock Edition).
3. The pack will automatically import and activate in your game.
4. Create a new world or edit an existing one, then enable **Hurtless** under **Behavior Packs**.
5. Start playing and **hurt** a lot **less**!

## Customization (Optional)

Want more or less protection?  
Edit the source code:

- Open `scripts/main.ts` in the behavior pack folder
- Adjust the `AMPLIFIER` value:
  - `3` → Resistance IV (60% reduction — default)
  - `4` → Resistance V (80% reduction)
  - `2` → Resistance III (40% reduction)
  - etc.

Save and reload your world to apply changes.

## Compatibility

- Minecraft Bedrock Edition 1.21.30+ (uses `@minecraft/server` module)
- Works in singleplayer, Realms, and dedicated servers
- Multiplayer compatible
- No resource pack required

## Source & Downloads

- Repository & Downloads: <https://github.com/Daniel-Walsh/hurtless.mcaddon>

## License

MIT License — free to use, modify, and share.

Enjoy a more peaceful (but still exciting) Minecraft experience! ❤️
