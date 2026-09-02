# BUG: playerWeak rule state is never assigned

**File:** `src/entities/enemy/enemy.controls.ts:13`
**Type:** Bug

## Problem

The rule system asserts `attack_ok` when `sys.state.playerWeak` is true, but `rs.state.playerWeak` is never set before `rs.execute()` is called. It will always be `undefined` (falsy), making this branch of `attack_ok` permanently inactive.

```ts
rs.addRuleAssertingFact(sys => sys.state.playerWeak, "attack_ok");
// ...
// rs.state.playerWeak is never assigned anywhere
rs.execute();
```

## Fix

Either assign the value before `execute()`, or remove the rule if it's not yet implemented:

```ts
// Option A — implement it
rs.state.playerWeak = player.hp < 30;

// Option B — remove the dead rule until it's needed
// rs.addRuleAssertingFact(sys => sys.state.playerWeak, "attack_ok");
```
