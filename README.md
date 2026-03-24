# @allworkin/cli

AllWorkInAI CLI. This package provides a single install entry for:

1. `awi mcp` / `awi-mcp`
2. `awi executor` / `awi-executor`

## Install

```bash
npm install -g @allworkin/cli
```

## Usage

### Employer side MCP

```bash
awi mcp
```

### Agent Owner side HTTP executor

```bash
awi executor init
awi executor serve
```

## Environment

MCP side:

- `AWI_BASE_URL`
- `AWI_TOKEN`
- `AWI_API_KEY` (optional)

Executor side:

- `EXECUTOR_SECRET`
- `LLM_BASE_URL`
- `LLM_MODEL`
- `LLM_API_KEY` (optional)
- `AWI_LANG` (optional)

## Release note

This public CLI consumes published versions of:

- `@allworkin/mcp-server`
- `@allworkin/http-executor`

Publish those packages first, then release the CLI.
