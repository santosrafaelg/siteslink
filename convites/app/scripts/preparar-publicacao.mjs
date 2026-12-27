import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const appDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const root = resolve(appDir, '../..')
const buildDir = resolve(appDir, 'dist')
const invitationsDir = resolve(root, 'convites')
const privateGiftListPath = join('thaina-guilherme', 'materiais', 'lista_presentes_atualizada.csv')
const privateGiftList = resolve(invitationsDir, privateGiftListPath)
const netlifyDir = resolve(root, '.netlify')
const publishDir = resolve(netlifyDir, 'site')

if (!existsSync(join(buildDir, 'index.html'))) throw new Error('Execute o build de convites antes de preparar a publicação.')
if (existsSync(join(buildDir, privateGiftListPath))) throw new Error('O build contém o CSV privado de presentes.')
if (dirname(publishDir) !== netlifyDir || basename(publishDir) !== 'site') throw new Error('Diretório de publicação inválido.')
for (const path of [netlifyDir, publishDir]) {
  if (existsSync(path) && lstatSync(path).isSymbolicLink()) throw new Error(`Link simbólico não permitido: ${path}`)
}

function isPublicFile(path) {
  const name = basename(path)
  if (lstatSync(path).isSymbolicLink()) return false
  if (resolve(path) === appDir) return false
  if (resolve(path) === privateGiftList) return false
  if (name.startsWith('.') || name === 'node_modules') return false
  if (/\.(?:zip|bundle|log|pem|key|pfx|p12)$/i.test(name)) return false
  return true
}

function checkConflicts(source, destination) {
  if (!existsSync(destination) || !isPublicFile(destination)) return
  if (lstatSync(source).isDirectory() && lstatSync(destination).isDirectory()) {
    for (const entry of readdirSync(source)) {
      checkConflicts(join(source, entry), join(destination, entry))
    }
    return
  }
  throw new Error(`O build de convites substituiria um arquivo existente: ${destination}`)
}

checkConflicts(buildDir, invitationsDir)

// O destino é sempre .netlify/site dentro deste repositório, nunca o código-fonte.
rmSync(publishDir, { recursive: true, force: true })
mkdirSync(publishDir, { recursive: true })

for (const entry of readdirSync(root)) {
  if (entry === 'netlify.toml') continue
  const source = join(root, entry)
  if (!isPublicFile(source)) continue
  cpSync(source, join(publishDir, entry), { recursive: true, filter: isPublicFile })
}
cpSync(buildDir, join(publishDir, 'convites'), { recursive: true })
console.log('Site preparado em .netlify/site, com o build de convites e os demais sites.')
