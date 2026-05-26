import { makePlayerWithSword } from "@/entities/player";
import { setPlayerBindings } from "@/entities/player/player.bindings";
import { setPlayerState } from "@/entities/player/player.state";
import type { kctx } from "@/kaplay.ctx";
import { TownScene } from "./town.scene";
import { makeVilager } from "@/entities/villager/villager";
import { loadMap } from "@/utils/map-loader";
import { makeEnemy } from "@/entities/enemy";
import { setEnemyControls } from "@/entities/enemy/enemy.controls";
import { makeGun } from "@/entities/gun/gun";
import { setGunState } from "@/entities/gun/gun.state";



export default function World(k: kctx) {
    return async () => {
        // Define entity registry using type prefixes
        // P = Player, V = Villager, E = Enemy

        const entityRegistry = {
            "P": (k: kctx, x: number, y: number) =>
                makePlayerWithSword(k, k.vec2(x, y)),
            "V": (k: kctx, x: number, y: number) =>
                makeVilager(k, k.vec2(x, y), 'axe'), // Default villager type
            "E": (k: kctx, x: number, y: number) => {
                // Enemy factory - to be implemented
               // console.warn("Enemy spawn not yet implemented");
                return makeEnemy(k, k.vec2(x, y));
            },
            "G": (k: kctx, x: number, y: number) => {
                // Enemy factory - to be implemented
               // console.warn("Enemy spawn not yet implemented");
                return makeGun(k, k.vec2(x, y), "1");
            }
        };

        // Load map generically
        const mapInstance = await loadMap(k, "./maps/map-small.json", entityRegistry);

        for (const gun of mapInstance.entities.guns) {
            setGunState(k, gun)
        }

        // Set player state and bindings after creation
        if (mapInstance.entities.player) {
          
            setPlayerState(k, mapInstance.entities.player);
            setPlayerBindings(k, mapInstance.entities.player);
        }

        for (const enemy of mapInstance.entities.enemies) {
            setEnemyControls(k, enemy, mapInstance.entities.player)
        }

        // Prepare entities structure for TownScene
        const entities = {
            player: mapInstance.entities.player,
            houses: mapInstance.objects,
            guns: mapInstance.entities.guns,
            villagers: mapInstance.entities.villagers,
            enemies: mapInstance.entities.enemies
        };

     
        TownScene(k, mapInstance.root, entities);
        
    };
};