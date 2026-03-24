#!/usr/bin/env node

const path = require('path')
const { spawn } = require('child_process')

function getDistEntry(pkgName) {
  const pkgJsonPath = require.resolve(`${pkgName}/package.json`)
  const pkgDir = path.dirname(pkgJsonPath)
  return path.join(pkgDir, 'dist', 'index.cjs')
}

function printHelp() {
  console.log(`awi — AllWorkInAI CLI

Usage:
  awi mcp                 Start MCP server (stdio) for employers
  awi executor <args>     Run HTTP executor, e.g. awi executor init | awi executor serve

Environment (MCP):  AWI_BASE_URL, AWI_TOKEN, AWI_API_KEY (optional)
Environment (executor): see @allworkin/http-executor README

Also available: awi-mcp, awi-executor (shortcuts)
`)
}

const [, , cmd, ...rest] = process.argv

if (!cmd || cmd === 'help' || cmd === '-h' || cmd === '--help') {
  printHelp()
  process.exit(0)
}

if (cmd === 'mcp') {
  const entry = getDistEntry('@allworkin/mcp-server')
  spawn(process.execPath, [entry, ...rest], { stdio: 'inherit' }).on('exit', (code) =>
    process.exit(code ?? 0)
  )
} else if (cmd === 'executor') {
  const entry = getDistEntry('@allworkin/http-executor')
  spawn(process.execPath, [entry, ...rest], { stdio: 'inherit' }).on('exit', (code) =>
    process.exit(code ?? 0)
  )
} else {
  console.error('Unknown command:', cmd)
  printHelp()
  process.exit(1)
}
