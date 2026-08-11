# Deployment Handshake — Power Apps canvas app

A small, ready-to-import **Power Apps canvas app** for automation intake. Visitors
pick what to automate, estimate volume/timeline, enter their details, and hit
**Send handshake** — which flips an in-app confirmation message.

This was generated programmatically (see `build.py`) by composing verified control
definitions from Microsoft's own PowerApps-Tooling sample apps, so every control
carries a valid template and should open cleanly in Power Apps Studio.

## What's inside

| Control | Template | Purpose |
| --- | --- | --- |
| `IntakeScreen` | screen | The only screen |
| `lblTitle` / `lblSubtitle` | TextCanvas (label) | Branding |
| `cboProjectType` | Combobox | What to automate (6 options) |
| `ddVolume` | Dropdown | Estimated monthly volume |
| `cboTimeline` | Combobox | Target timeline |
| `txtName` / `txtEmail` / `txtGoal` | Text input | Free-text details |
| `btnSubmit` | Button | `OnSelect = Set(gSubmitted, true)` |
| `lblConfirm` | TextCanvas (label) | `If(gSubmitted, "Thanks — we'll be in touch…", "")` |

## Import into Power Apps

**Option A — open the file directly**
1. Go to <https://make.powerapps.com> and sign in.
2. Left menu → **Apps** → **Import canvas app** (or **File → Open → Browse** from Studio).
3. Select `DeploymentHandshake.msapp`.
4. Pick an environment / create it, then **Import**.

**Option B — add to a solution (recommended for ALM)**
1. Create or open a solution in make.powerapps.com.
2. **Add existing → Apps → Canvas app → From package (.msapp)**.
3. Choose `DeploymentHandshake.msapp` and import.

> The app is environment-agnostic (no data sources, no connections), so import
> won't prompt for connection references.

## Customize

Open the app in Studio and edit:
- Combobox/Dropdown **Items** (the option lists).
- Text input **HintText** placeholders.
- `btnSubmit.OnSelect` (e.g. patch to Dataverse, call a Power Automate flow, or send an email).
- `lblConfirm.Text` copy.

To change the app name, edit `Properties.json` → `Name` and
`Resources/PublishInfo.json` → `AppName` (or just rename on import).

## Regenerate `DeploymentHandshake.msapp`

`build.py` re-fetches the sample control definitions from GitHub and rebuilds the
`.msapp`. It needs `gh` (authenticated) and network access:

```bash
pip install nothing   # pure stdlib + gh
python3 build.py
```

The committed `.msapp` is the artifact you import; `build.py` is only there so the
app can be regenerated/edited in source.

## Notes / caveats

- Built from the raw `.msapp` control format (no `pac` required). `pac canvas pack`
  is **not** needed to import — Power Apps Studio reads the `.msapp` directly.
- `Src/*.pa.yaml` and `checksum.json` were omitted on purpose; Studio regenerates
  them from `Controls/*.json` on open.
- If you prefer the modern YAML source + `pac` workflow, run
  `pac canvas unpack --msapp DeploymentHandshake.msapp --sources ./src` to get the
  editable YAML source, edit it, then `pac canvas pack` it back.
