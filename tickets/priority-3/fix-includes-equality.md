# CLEANUP: Replace single-item .includes() checks with direct equality

**File:** `src/entities/player/player.bindings.ts:9,16,21,33,37,41,45,59`
**Type:** Cleanup

## Problem

Throughout `player.bindings.ts`, single-item arrays are used with `.includes()` for what are simple equality checks:

```ts
if (["attack"].includes(key)) { ... }
if (["run"].includes(key)) { ... }
if (["roll"].includes(key)) { ... }
if (["left"].includes(key)) { ... }
// etc.
```

This is unnecessarily indirect and misleading — it implies the list might grow.

## Fix

```ts
if (key === "attack") { ... }
if (key === "run") { ... }
if (key === "roll") { ... }
if (key === "left") { ... }
// etc.
```
