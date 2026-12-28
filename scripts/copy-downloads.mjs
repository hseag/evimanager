import { cp, mkdir, rm, stat } from 'node:fs/promises'
import { resolve } from 'node:path'

const outputDirectory = process.env.SITE_OUTPUT_DIR ?? 'public'
const source = resolve('downloads')
const destination = resolve(outputDirectory, 'downloads')

let hasDownloads = false
try {
  await stat(source)
  hasDownloads = true
} catch (error) {
  if (error.code !== 'ENOENT') throw error
}

await rm(destination, { recursive: true, force: true })
await mkdir(resolve(outputDirectory), { recursive: true })
if (hasDownloads) await cp(source, destination, { recursive: true })
