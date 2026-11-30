import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'node:path'
import { readdirSync } from 'node:fs'

// Build every top-level HTML page (index, shop, cart, ...) instead of only index.html
const root = import.meta.dirname
const pages = Object.fromEntries(
    readdirSync(root)
        .filter((file) => file.endsWith('.html'))
        .map((file) => [file.replace(/\.html$/, ''), resolve(root, file)])
)

export default defineConfig({
    plugins: [
        tailwindcss(),
    ],
    build: {
        rollupOptions: {
            input: pages,
        },
    },
})
