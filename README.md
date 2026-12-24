# Merry Crisis 🎁

**All you wanted was a Christmas greeting. Santa had other plans.**

An interactive greeting for Hack Club VIT Chennai’s Festive Frustration — The Rage Click Challenge. Making Christmas unnecessarily complicated since 2026.

## Play

Catch the gold button, negotiate cookie consent and survive a fictional CAPTCHA. Tear through six layers of wrapping, dismiss multiplying confirmations, ring a bell and shovel snow off a suspicious greeting. The final scene includes a downloadable PNG survival certificate.

Open the frustration meter for live statistics. Try each navigation item, including Settings for a stubborn reindeer volume slider. Audio starts muted. Choose a local sound effect in Settings and unmute to play it on clicks. The file stays on your device.

Append `?demo=1` to the URL for the shorter recording path. The demo reduces the dodge limit and verification rounds, lowers the bell quota, speeds up loading and increases shovel size. Toggling modes starts over.

## Controls and accessibility

- Use a mouse, touch or keyboard. Enter activates the greeting without a chase. Shovel a scoop provides an alternative to dragging.
- Escape dismisses the current dialog or returns to the beginning. Close all clears the confirmation stack.
- Header controls toggle audio and motion or restart the session. The site respects reduced motion on first load.

## Adaptive Frustration Engine

All state lives in React memory. Clicks less than 420 ms apart count as rage clicks. Each dodge adds 5 points, each rage click adds 4, each dismissal adds 3 and each challenge adds 5. The engine adds the integer part of 0.9 times the click count plus one point per eight seconds. The score stops at 100.

Thresholds of 0, 25, 50 and 75 select Festive, Suspicious, Christmas Chaos and Merry Crisis. The site changes snowfall, Santa’s commentary, decorations and dialog timing. The measured counters freeze at the reveal. Approval, patience, personality and spirit are jokes. Nothing is sent to an analytics service.

## Development

React 18, TypeScript, Vite, Lucide, CSS animation, SVG scenery and Canvas. Use Node.js 22 and npm.

```sh
npm install
npm run dev
npm run build
npm run preview
```

The build runs TypeScript checking before bundling. No API keys, server or database are needed.

## Deploy

Import this repository into Vercel with the Vite preset. Keep the root directory at the repository root, build with `npm run build` and serve `dist`. Push to the connected production branch to publish updates. For another static host, upload the contents of `dist` and preserve its subdirectories.


## Santa fights back

In normal mode the button dodges five times. Rapid tearing can restore two layers twice, and a fast final bell strike adds three penalty rings once. Rapid clicks also trigger a live combo badge. The last claim button turns into a fake skip button. Wait out the timer or keep clicking until Santa surrenders. Demo mode retains the timer prank and changing quota but removes the extra wrapping and bell penalties.
