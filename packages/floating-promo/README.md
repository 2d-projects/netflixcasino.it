# @landing-kit/floating-promo (private)

Bonus popup + floating Play CTA for Next.js casino landings. **Not published to the public npm registry.**

`"private": true` in `package.json` blocks accidental `npm publish` to npmjs.org.

---

## Use in another project (recommended)

### Option A — copy the folder

Copy `packages/floating-promo` into the new repo and add a path alias:

```json
// tsconfig.json
"@floating-promo": ["./packages/floating-promo/src/index.ts"]
```

```tsx
import "@floating-promo/styles.css";
import { FloatingPromoProvider, FloatingPromoStack } from "@floating-promo";
```

### Option B — `file:` dependency (built `dist/`)

In the **consumer** `package.json`:

```json
"dependencies": {
  "@landing-kit/floating-promo": "file:../shared/floating-promo"
}
```

Build the package once:

```bash
cd ../shared/floating-promo && npm run build
```

```tsx
import "@landing-kit/floating-promo/styles.css";
import { FloatingPromoProvider, FloatingPromoStack } from "@landing-kit/floating-promo";
```

### Option C — separate Git repo + submodule / clone

Keep one private Git repo with this package; clone or submodule into each landing.

---

## Private npm registry (optional)

If you want `npm install` from a **private** registry (not public npm):

### GitHub Packages (private repo)

1. Create a **private** GitHub repo for this package.
2. Before first publish, in `package.json`:
   - remove `"private": true` (only for publish; keep repo private on GitHub)
   - set your scope, e.g. `"name": "@YOUR_GITHUB_USER/floating-promo"`
   - add:

```json
"publishConfig": {
  "registry": "https://npm.pkg.github.com"
}
```

3. Publish:

```bash
npm login --registry=https://npm.pkg.github.com
npm run build
npm publish
```

4. In each **consumer** project, `.npmrc`:

```
@YOUR_GITHUB_USER:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

```bash
npm install @YOUR_GITHUB_USER/floating-promo
```

Token needs `read:packages` (and `write:packages` to publish).

### npm private packages (paid)

Scoped package with `"publishConfig": { "access": "restricted" }` on a paid npm org — not public, but requires npm Teams/Pro.

---

## Config (per site)

```ts
import type { FloatingPromoConfig } from "@landing-kit/floating-promo";

export const floatingPromoConfig: FloatingPromoConfig = {
  theme: {
    primary: "#DA291C",
    primaryMid: "#C42419",
    primaryDark: "#9A1610",
    primaryLight: "#FCEDEB",
    accent: "#FFE08A",
    borderGradientStart: "#FF6B63",
  },
  copy: {
    floating: { label: "Play", subline: "Real money", ariaLabel: "..." },
    bonus: {
      headline: "...",
      timerHint: "...",
      offerLine: "$1,500 bonus + 200 free spins",
      cta: "Claim now",
      timerMinutesLabel: "min",
      timerSecondsLabel: "sec",
      ariaMinimize: "Minimize bonus banner",
      ariaExpand: "Expand bonus banner",
    },
  },
  ctaUrlEncoded: "base64...",
  initialDelayMs: 15_000,
  initialTimerSeconds: 60,
  scrollShowOffset: 320,
};
```

```tsx
<FloatingPromoProvider config={{ ...floatingPromoConfig, headingClassName: font.className }}>
  {children}
  <FloatingPromoStack />
</FloatingPromoProvider>
```

Requires **Tailwind v4** and **lucide-react**.
