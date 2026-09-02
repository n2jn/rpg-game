# BUG: Camera scale comparison always evaluates to true

**File:** `src/utils/camera.ts:7`
**Type:** Bug

## Problem

`k.vec2(cameraZoomValue) !== k.getCamScale()` compares object references, not values.
A new `Vec2` is constructed every evaluation, so the condition is always `true` — `setCamScale` fires every frame unnecessarily.

Same issue exists in `focusOnMouse` at line 27.

## Fix

```ts
// Before
if (k.vec2(cameraZoomValue) !== k.getCamScale()) {

// After
if (k.getCamScale().x !== cameraZoomValue) {
```
