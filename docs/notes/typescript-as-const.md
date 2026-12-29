# Understanding `as const` in TypeScript

Why does FinTrack declare its palette with both `const` and `as const`? The first controls whether you can reassign the variable. The second tells TypeScript how to interpret the values inside the palette.

## Start with a plain object

Before reading the comments, predict which change TypeScript will allow.

```ts
const palette = { primary: '#244735' };

palette.primary = '#FFFFFF';       // Allowed
// palette = { primary: '#FFFFFF' }; // Error if uncommented
```

The first assignment edits a property on the existing object. The second tries to assign a new object to a variable declared with `const`. Since the property can change, TypeScript gives `palette.primary` the type `string`. Inferring this broader type from one specific value is called **widening**.

## Add a const assertion

```ts
const colors = {
  primary: '#244735',
  surface: '#FFFFFF',
} as const;

type Primary = typeof colors.primary; // '#244735'
// colors.primary = '#FFFFFF'; // Error if uncommented: primary is readonly
```

`'#244735'` is a **literal type**, a type with exactly one possible value. Here, `typeof` asks TypeScript for the type it inferred for the property. The `as const` assertion preserves each hex value as a literal type and makes each property readonly. TypeScript checks those rules during development. The emitted JavaScript is still an ordinary object.

## Use the palette to check a function call

Suppose a function should accept only colors from the palette above. TypeScript can derive the allowed values directly from the object.

```ts
type Palette = typeof colors;
type ColorName = keyof Palette;      // 'primary' | 'surface'
type ColorValue = Palette[ColorName]; // '#244735' | '#FFFFFF'

function makeBorder(color: ColorValue) {
  return { borderColor: color };
}

makeBorder(colors.primary);
// makeBorder('#123456'); // Error if uncommented: outside this palette
```

`keyof` collects the property names. Looking up those names with `Palette[ColorName]` collects their value types. The vertical bar means “either.” FinTrack's [theme palette](../../source/theme/colors.ts) uses the same pattern of declaring colors with `as const`.

**Check your understanding:** If you add `danger: '#DC2626'` to the example palette, will `makeBorder(colors.danger)` compile?

**Answer:** Yes. `ColorName` now includes `'danger'`, so `ColorValue` automatically includes `'#DC2626'`.
