# shoot-game-app

Top-down 2D action game built with **KaPlay** (game framework), **TypeScript**, **Vite**, and **React** (UI layer only).

## Stack

- **KaPlay** — game engine (scenes, sprites, physics, input, state machines)
- **Vite** — build tool
- **TypeScript** — strict typing throughout
- **React** — only used for the HTML UI layer outside the canvas (`App.ui.tsx`)

## Project layout

```
src/
  entities/         # Game object factories + behavior
    player/         # makePlayer, state machine, animations, input bindings
    enemy/          # makeEnemy, AI controls, animations
    gun/            # makeGun, shooting controls
    villager/       # makeVillager
  scenes/           # Scene definitions (one folder per scene)
    level_0/        # Dev/animation preview scene
    level_1/        # Fight scene (player vs enemy)
    Camp/           # Camp overworld scene
    Town/           # Town overworld scene
  utils/            # Shared utilities (camera, animation, input, map, tile)
  types/            # Shared TypeScript types
  kaplay.ctx.ts     # KaPlay instance factory
  kaplay.assets.ts  # All sprite/asset loading
  App.game.tsx      # Game bootstrap (scenes + assets)
  App.ui.tsx        # React UI shell
public/
  maps/             # Tiled map files (.tmx, .json, tilesets)
  sprites/          # Sprite sheets (hero, enemies, villagers)
tickets/
  priority-1/       # Bugs — fix first
  priority-2/       # Duplication / refactors
  priority-3/       # Cleanup
  bin/              # Completed tickets
```

## Key conventions

- **Entity factories** return a KaPlay component array (no classes). Named `makeX`.
- **Scene functions** receive `k: kctx` and optionally a `map` parent `GameObj`.
- **State machines** use KaPlay's `k.state()` + `onStateEnter`. Player states: `idle | left | right | up | down | run | roll | attack | die`.
- **Spawnpoints** in Tiled maps use prefix convention: `P-*` = player, `E-*` = enemy, `V-*` = villager, `G-*` = gun.
- **Z-index** is set to `pos.y` so entities closer to the bottom render on top.
- **Input** is button-based (`k.onButtonDown`, `k.onButtonPress`) with key bindings in `kaplay.ctx.ts`. AZERTY layout: Z=up, Q=left, S=down, D=right.
- **No comments** unless the why is non-obvious. No docblocks.

## Agents

- **product** — manages the ticket backlog (create, prioritize, move to bin)
- **developer** — implements tickets from the backlog

## Workflow

1. User requests a feature or change → product agent creates a ticket
2. Developer agent picks up the ticket and implements it
3. On completion the ticket moves to `tickets/bin/`
4. The main Claude Code session orchestrates and is always available to talk to
