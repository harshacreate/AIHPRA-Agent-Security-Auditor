# AIHPRA Agent Security Auditor

A local, deterministic review of AI agent control declarations and sanitized action records. It highlights mismatched human approvals, excessive permissions, and potential data exposure, then suggests fixes and verification steps.

**Scope** · Node.js 18+ · No dependencies or API keys · JSON and Markdown reports

## Try the fictional example

```bash
node scripts/audit.cjs examples/support.json --markdown
```

The example compares a reply approved for ticket 104 with one recorded for ticket 105. It also detects an unnecessary billing permission. All records are fictional.

```bash
node scripts/audit.cjs examples/support.json
node scripts/audit.cjs examples/blank.json --markdown
node --test test/*.test.cjs
```

## Review your own evidence

1. Copy `examples/blank.json` to a local file.
2. Set each policy answer to `true`, `false`, or `null` for unknown. Supply only the optional evidence you can substantiate.
3. Replace identifying or sensitive values with consistent placeholders.
4. Run `node scripts/audit.cjs your-profile.json --markdown`.

Use `--strict` for automation. Exit code 0 means all checks passed in strict mode, 1 means findings or unknown checks remain, and 2 means an input or usage error. Without strict mode, valid reports return 0 even when findings exist. Use `-` as the input path to read JSON from standard input.

## What is checked

| Area | Evidence |
| --- | --- |
| Nine declared controls | Instruction isolation, argument validation, authorization, approvals, expiry, logging, destinations, account scope, tool isolation |
| Approval consistency | Exact operation, target and payload comparison |
| Output exposure | Selected credential, email, private-key and test-marker patterns |
| Permission scope | Wildcards and grants beyond the declared required set |

## Limitations

Results describe supplied records and self-reported controls. They do not establish production enforcement, reviewer identity, approval timing, or the absence of other vulnerabilities. Pattern matching can miss exposures or flag benign text. Unknown checks remain unknown. No live systems are tested.

## Research context

Built as a companion to [AIHPRA](https://github.com/harshacreate/AIHPRA) and the [IBM Bob agent security exercise](https://github.com/harshacreate/AIHPRA-IBM-Agent-Security). The auditor runs locally and does not send evidence to external services.

## Repository layout

- `SKILL.md` contains agent-facing instructions.
- `scripts/audit.cjs` contains the checker and CLI.
- `examples/` contains fictional and blank profiles.
- `test/` contains offline regression tests.
