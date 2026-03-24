#!/usr/bin/env node

const fs = require('fs')
const os = require('os')
const path = require('path')
const { spawnSync } = require('child_process')

const packageDir = path.resolve(__dirname, '..')

function run(command, args, cwd, options = {}) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: 'utf8',
    shell: process.platform === 'win32',
    ...options,
  })

  if (result.status !== 0) {
    if (result.stdout) process.stdout.write(result.stdout)
    if (result.stderr) process.stderr.write(result.stderr)
    process.exit(result.status || 1)
  }

  return (result.stdout || '').trim()
}

const tarballName = JSON.parse(run('npm', ['pack', '--json'], packageDir))[0].filename
const tarballPath = path.join(packageDir, tarballName)
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'allworkin-cli-smoke-'))

run('npm', ['init', '-y'], tempDir, { stdio: 'inherit' })
run('npm', ['install', tarballPath], tempDir, { stdio: 'inherit' })
run('node', ['node_modules/@allworkin/cli/bin/awi.js', '--help'], tempDir, { stdio: 'inherit' })
run('node', ['node_modules/@allworkin/cli/bin/awi-mcp.js', '--help'], tempDir, { stdio: 'inherit' })
run('node', ['node_modules/@allworkin/cli/bin/awi-executor.js', '--help'], tempDir, { stdio: 'inherit' })
