# CLEANUP: Delete ~150 lines of commented-out dead code in gun.controls.ts

**File:** `src/entities/gun/gun.controls.ts:50-209`
**Type:** Cleanup

## Problem

Lines 50-209 are a large block of commented-out code for an old weapon system (`makePlayerWeapon`, `setPlayerWeaponControls`). It's superseded by the current gun system and clutters the file.

## Fix

Delete lines 50-209. Git history preserves the old code if it's ever needed.
