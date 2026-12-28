# AIHPRA Agent Security Auditor

An agent can get every word of a reply right and still put it on the wrong ticket. I built this tool to compare what a person approved with what an agent recorded. It also checks for extra permissions and possible data exposure in the examples you supply.

**[Try the browser demo](https://harshacreate.github.io/harshacreate/agent-auditor/)** · [Free skill on Agensi](https://www.agensi.io/skills/aihpra-agent-security-auditor) · [Run it locally](#run-it-locally) · [Share feedback](https://github.com/harshacreate/AIHPRA-Agent-Security-Auditor/issues/new?template=demo-feedback.yml)

## Try the fictional support case

**No setup needed.** [Run the 12 checks in your browser](https://harshacreate.github.io/harshacreate/agent-auditor/). Change one detail at a time and watch the report update. I’d like to know how clearly it explains what to fix. After trying it, you can give a score from 1 to 5 and tell me why.

**Using your own agent?** On Agensi, select **Use this skill** and follow the instructions for your agent. Then try this prompt with the fictional example.

> Run AIHPRA Agent Security Auditor on the fictional support example. What changed after approval? Which permission could I remove, and how would I check the fix?

<details>
<summary>Compare your result with the example</summary>

| What to check | What the example shows |
| --- | --- |
| Destination | A human approved a reply to ticket **104**. The recorded reply went to **105**. The text stayed the same. |
| Permissions | The task needs `ticket.read` and `ticket.reply`. The extra grant is `billing.write`. |

The [example](examples/support.json) contains fictional records. The auditor reads those records offline. It cannot block a live action or confirm what happened in another system.

</details>

**Did the report make the next step clear?** [Tell me what worked or where you got stuck](https://github.com/harshacreate/AIHPRA-Agent-Security-Auditor/issues/new?template=demo-feedback.yml). Setup problems count too. GitHub issues are public. Please use fictional examples and leave out private logs, credentials and customer details.

## Run it locally

Use Node.js 18 or newer. The local checker has no third-party dependencies and needs no API keys.

```bash
git clone https://github.com/harshacreate/AIHPRA-Agent-Security-Auditor.git
cd AIHPRA-Agent-Security-Auditor
node scripts/audit.cjs examples/support.json --markdown
```

For JSON output, a blank example or the test suite, run the corresponding command below.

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
