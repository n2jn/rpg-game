# BUG: Duplicate attack condition block — second check is dead code

**File:** `src/entities/enemy/enemy.controls.ts:66-76`
**Type:** Bug

## Problem

The `attack`/`attack_ok` condition is checked twice in sequence. The second block (lines 74-76) is unreachable because the first block always returns when its condition is met.

```ts
// First check — correct, returns early
if (rs.minimumGradeForFacts("attack", "attack_ok") > 0) {
    if (dir.y < 0) {
        enemy.spin(player)
        return;
    }
    enemy.slam(player)
    return;  // <-- always returns here
}

// Dead code — this block can never execute
if (rs.minimumGradeForFacts("attack", "attack_ok") > 0) {
    enemy.spin(player);
    return
}
```

## Fix

Delete lines 74-77 (the second duplicate block).
