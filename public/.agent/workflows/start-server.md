---
description: How to start the PromptCraft development server
---

# Starting the Dev Server

// turbo-all

## Quick Start (Recommended)
1. Double-click `start-server.bat` in the project root
2. Wait for "Ready" message
3. Open http://localhost:3000

## Manual Start
1. Open terminal in `d:\Promptcraft 2.0\promptcraft-app`
2. Run: `npm run dev`
3. Wait for "Ready" message

## Troubleshooting

### Server stops unexpectedly
- Run `npm run build` to check for errors
- If build succeeds, run `npm run dev` again

### Port 3000 in use
- Close other applications using port 3000
- Or run: `npx kill-port 3000` then `npm run dev`

### TypeScript errors
- Run: `npx tsc --noEmit`
- Fix any reported errors
- Restart server
