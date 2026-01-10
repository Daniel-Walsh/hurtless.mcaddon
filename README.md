<p align="center">
  <img width="128" height="128" alt="pack icon" src="https://raw.githubusercontent.com/Daniel-Walsh/hurtless.mcaddon/refs/heads/main/behavior_packs/deed_hurt/pack_icon.png" />
</p>

<p align="center">
  <img width="604" height="104" alt="logo" src="https://github.com/user-attachments/assets/ac18791c-2a07-485f-b623-dfa341976bbe" />
</p>

# Hurtless Behaviour Pack for Minecraft Bedrock

**Hurtless** helps you **hurt less** in Minecraft survival mode, reducing the damage you receive so you can focus on exploration and creativity over combat and quick reflexes.

This lightweight Minecraft Bedrock Edition behaviour pack applies a strong, permanent Resistance effect to all players, significantly reducing damage from mobs and other hostile sources. Combat becomes much less punishing, giving you the freedom to explore, build, and adventure without constant fear of death.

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

1. Download the latest `.mcpack` file from the [GitHub repository](https://github.com/Daniel-Walsh/hurtless.mcaddon).
2. Double-click the downloaded `.mcpack` file (or open it directly in Minecraft Bedrock Edition).
3. The pack will automatically import and activate in your game.
4. Create a new world or edit an existing one, then enable **Hurtless** under **Behaviour Packs**.
5. Start playing and **hurt** a lot **less**!

## Customization (Optional)

Want more or less protection?  
Edit the source code:

1. Open `scripts/main.ts` in the behaviour pack folder
2. Adjust the `AMPLIFIER` value:
  - `3` → Resistance IV (60% reduction — default)
  - `4` → Resistance V (80% reduction)
  - `2` → Resistance III (40% reduction)
  - etc.
3. Rebuild the project and reinstall in Minecraft
4. Re-apply the pack to your world

## Compatibility

- Minecraft Bedrock Edition 1.21.30+ (uses `@minecraft/server` module)
- Works in singleplayer, Realms, and dedicated servers
- Multiplayer compatible
- Works with popular addons like Actions & Stuff and Realismcraft

## Source & Downloads

- Repository & Downloads: <https://github.com/Daniel-Walsh/hurtless.mcaddon>

## Credits

- Logo generated with [Textcraft](https://textcraft.net/)

## License

MIT License — free to use, modify, and share.

Enjoy a more peaceful (but still exciting) Minecraft experience! ❤️
