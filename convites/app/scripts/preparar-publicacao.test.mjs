import { execFileSync, spawnSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, readFileSync, rmSync, copyFileSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { test } from 'node:test'
import assert from 'node:assert/strict'

const script = join(dirname(fileURLToPath(import.meta.url)), 'preparar-publicacao.mjs')

function fixture() {
  const root = mkdtempSync(join(tmpdir(), 'siteslink-publicacao-'))
  const put = (path, content) => {
    const target = join(root, path)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, content)
  }
  const scriptCopy = join(root, 'convites', 'app', 'scripts', 'preparar-publicacao.mjs')
  mkdirSync(dirname(scriptCopy), { recursive: true })
  copyFileSync(script, scriptCopy)
  put('index.html', 'site principal')
  put('_redirects', 'redirect existente')
  put('convites/album/index.html', 'álbum existente')
  put('convites/thaina-guilherme/materiais/lista_presentes_atualizada.csv', 'dados locais')
  put('convites/thaina-guilherme/materiais/cartao-thainaguilherme.html', 'cartão público')
  put('convites/app/src/private.ts', 'fonte da aplicação')
  put('convites/app/dist/index.html', 'aplicação compilada')
  put('convites/app/dist/assets/app.js', 'bundle')
  return { root, scriptCopy, put }
}

test('publica o build sem excluir os demais sites nem publicar o código da aplicação', () => {
  const { root, scriptCopy } = fixture()
  try {
    execFileSync(process.execPath, [scriptCopy])
    const output = join(root, '.netlify', 'site')
    assert.equal(readFileSync(join(output, 'index.html'), 'utf8'), 'site principal')
    assert.equal(readFileSync(join(output, '_redirects'), 'utf8'), 'redirect existente')
    assert.equal(readFileSync(join(output, 'convites', 'index.html'), 'utf8'), 'aplicação compilada')
    assert.equal(readFileSync(join(output, 'convites', 'assets', 'app.js'), 'utf8'), 'bundle')
    assert.equal(readFileSync(join(output, 'convites', 'album', 'index.html'), 'utf8'), 'álbum existente')
    assert.equal(readFileSync(join(output, 'convites', 'thaina-guilherme', 'materiais', 'cartao-thainaguilherme.html'), 'utf8'), 'cartão público')
    assert.equal(existsSync(join(output, 'convites', 'thaina-guilherme', 'materiais', 'lista_presentes_atualizada.csv')), false)
    assert.equal(existsSync(join(output, 'convites', 'app')), false)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('interrompe a montagem em caso de conflito sem apagar a saída anterior', () => {
  const { root, scriptCopy, put } = fixture()
  try {
    put('convites/index.html', 'convite existente')
    put('.netlify/site/anterior.txt', 'saída anterior')
    const result = spawnSync(process.execPath, [scriptCopy], { encoding: 'utf8' })
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /substituiria um arquivo existente/)
    assert.equal(readFileSync(join(root, '.netlify', 'site', 'anterior.txt'), 'utf8'), 'saída anterior')
    assert.equal(readFileSync(join(root, 'convites', 'index.html'), 'utf8'), 'convite existente')
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})

test('interrompe a montagem se o CSV privado aparecer no build', () => {
  const { root, scriptCopy, put } = fixture()
  try {
    put('convites/app/dist/thaina-guilherme/materiais/lista_presentes_atualizada.csv', 'dados locais')
    put('.netlify/site/anterior.txt', 'saída anterior')
    const result = spawnSync(process.execPath, [scriptCopy], { encoding: 'utf8' })
    assert.notEqual(result.status, 0)
    assert.match(result.stderr, /CSV privado/)
    assert.equal(readFileSync(join(root, '.netlify', 'site', 'anterior.txt'), 'utf8'), 'saída anterior')
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})
