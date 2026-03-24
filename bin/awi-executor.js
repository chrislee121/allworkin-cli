#!/usr/bin/env node

const path = require('path')
const { spawn } = require('child_process')

function getDistEntry(pkgName) {
  const pkgJsonPath = require.resolve(`${pkgName}/package.json`)
  const pkgDir = path.dirname(pkgJsonPath)
  return path.join(pkgDir, 'dist', 'index.cjs')
}

const entry = getDistEntry('@allworkin/http-executor')
const argv = process.argv.slice(2)

const child = spawn(process.execPath, [entry, ...argv], { stdio: 'inherit' })
child.on('exit', (code) => process.exit(code ?? 0))
