# Replace SunFilledIcon / MoonFilledIcon with Lucide icons in ThemeSwitch

## Context

- `components/theme-switch.tsx` is the only place where both icons are used:
  - line 7 — import `import { SunFilledIcon, MoonFilledIcon } from "./icons";`
  - line 41 — render `{isLight ? <SunFilledIcon size={22} /> : <MoonFilledIcon size={22} />}`
- `components/icons.tsx` contains only `MoonFilledIcon` and `SunFilledIcon` — after the replacement the file becomes dead code.
- `lucide-react@^1.77.0` is already a dependency — nothing needs to be installed.
- The `IconSvgProps` type (`types/index.ts`) is used only in `icons.tsx`, so it also becomes unused.
- Lucide icons accept a `size` prop (number), so the API matches the current `<SunFilledIcon size={22} />`.

## Icon choice

| Theme | Before                         | After                |
| ----- | ------------------------------ | -------------------- |
| Light | `<SunFilledIcon size={22} />`  | `<Sun size={22} />`  |
| Dark  | `<MoonFilledIcon size={22} />` | `<Moon size={22} />` |

- Light theme → `Sun` (outline sun, the counterpart of `SunFilledIcon`).
- Dark theme → `Moon` (crescent, the counterpart of `MoonFilledIcon`).
- Closer to a "filled" look as an alternative: `SunMedium` and `MoonStar`.

## Steps

- [x] **Step1: `components/theme-switch.tsx`**
  - Remove line 7: `import { SunFilledIcon, MoonFilledIcon } from "./icons";`
  - Add the import: `import { Moon, Sun } from "lucide-react";`
  - In line 41 replace the render with:
    ```tsx
    {
      isLight ? <Sun size={22} /> : <Moon size={22} />;
    }
    ```
  - Leave the rest of the markup (`aria-label`, classes, wrappers) untouched. Keep `"use client"` as is.

- [x] **Step2: `components/icons.tsx`** — delete the file (both icons are no longer used anywhere).

- [x] **Step3: `types/index.ts`** — remove the unused `IconSvgProps` export along with `import { SVGProps } from "react";`.

- [x] **Step4: Verification**
  - `grep` for `SunFilledIcon|MoonFilledIcon|IconSvgProps|components/icons` → there should be no matches.
  - `npm run lint` and `npm run build` (or `tsc --noEmit`) — make sure there are no unused-import errors.

## Risks

Minimal: only the imports and the icon element itself change; behavior/sizes/color are close, since Lucide uses `stroke="currentColor"` by default. The only visual difference is that Lucide icons are outline rather than filled; `strokeWidth` controls the thickness if desired.
