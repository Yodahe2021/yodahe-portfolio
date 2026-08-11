#!/usr/bin/env python3
"""
Build DeploymentHandshake.msapp — a Power Apps canvas app for automation intake.

The app is composed entirely from VERIFIED control subtrees extracted from
Microsoft's own PowerApps-Tooling sample apps (downloaded at build time via the
GitHub API), so every control carries a valid Template / DynamicControlDefinitionJson.
We then:
  * clone the control subtrees we need (Screen, TextCanvas label, Combobox,
    Dropdown, TextInput, Button),
  * reassign ControlUniqueIds and Parent references so the tree is consistent,
  * set Power Fx formulas (Items, Text, Default, OnSelect, confirmation toggle),
  * merge each sample's References/Templates.json (and friends) into one library,
  * write a valid .msapp zip (back-slash separators, matching the on-disk format).

Output: DeploymentHandshake.msapp  (importable in Power Apps Studio / a solution)

Note: this runs `gh api` to fetch the sample apps, so it needs `gh` authenticated
and network access. The committed .msapp is the artifact you import; this script
only regenerates it.
"""

import base64
import copy
import json
import os
import uuid
import zipfile

REPO = "microsoft/PowerApps-Tooling"
BRANCH = "master"

SAMPLES = {
    # Provides: Screen, Combobox, Dropdown, TextCanvas label, appinfo + Host
    "combobox": "src/PAModelTests/Apps/ComboboxDropdown.msapp",
    # Provides: TextInput (classic "text" template) + classic label
    "dup": "src/PAModelTests/Apps/DuplicateScreen.msapp",
    # Provides: Button
    "teststudio": "src/PAModelTests/Apps/TestStudio_Test.msapp",
    # Provides: TextCanvas label subtree (Controls/4.json of HelloWorld)
    "helloworld_ctl": "src/Persistence.Tests/_TestData/AppsWithYaml/HelloWorld.msapp/Controls/4.json",
}

OUT_DIR = os.path.dirname(os.path.abspath(__file__))
OUT_MSAPP = os.path.join(OUT_DIR, "DeploymentHandshake.msapp")


def gh_get(path):
    """Fetch a file's raw bytes from the GitHub API (base64 content)."""
    import subprocess
    url = f"https://api.github.com/repos/{REPO}/contents/{path}?ref={BRANCH}"
    out = subprocess.check_output(["gh", "api", url, "--jq", ".content"])
    b64 = out.decode().strip()
    return base64.b64decode(b64)


def load_msapp(path_bytes):
    """Return {normalized_name: bytes} for a .msapp zip."""
    import io
    d = {}
    src = io.BytesIO(path_bytes) if isinstance(path_bytes, (bytes, bytearray)) else open(path_bytes, "rb")
    with zipfile.ZipFile(src) as z:
        for n in z.namelist():
            d[n.replace("\\", "/")] = z.read(n)
    return d


def load_msapp_from_api(api_path):
    return load_msapp(gh_get(api_path))


def find_control(msapp, template_name):
    """Return a deep copy of the first control subtree whose Template.Name == template_name."""
    for name, data in msapp.items():
        if name.startswith("Controls/") and name.endswith(".json"):
            node = json.loads(data)
            top = node.get("TopParent", {})

            def walk(n):
                if n.get("Template", {}).get("Name") == template_name:
                    return n
                for c in n.get("Children", []):
                    r = walk(c)
                    if r:
                        return r
                return None

            res = walk(top)
            if res:
                return copy.deepcopy(res)
    raise RuntimeError(f"control template '{template_name}' not found")


def set_rule(control, prop, value):
    """Set a control's rule InvariantScript for `prop` (create if missing) and register in ControlPropertyState."""
    rules = control.setdefault("Rules", [])
    for r in rules:
        if r.get("Property") == prop:
            r["InvariantScript"] = value
            break
    else:
        rules.append({
            "Property": prop,
            "Category": "Behavior" if prop in ("OnSelect", "OnChange", "OnVisible") else "Data",
            "InvariantScript": value,
            "RuleProviderType": "Unknown",
        })
    cps = control.setdefault("ControlPropertyState", [])
    if prop not in cps:
        cps.append(prop)


def fix_parents(node):
    """Make every child's Parent equal to this node's Name."""
    for c in node.get("Children", []):
        c["Parent"] = node["Name"]
        fix_parents(c)


def reassign_uids(node, counter):
    node["ControlUniqueId"] = str(counter)
    counter += 1
    for c in node.get("Children", []):
        counter = reassign_uids(c, counter)
    return counter


def clone_and_prep(template_name, new_name, msapp):
    c = find_control(msapp, template_name)
    c["Name"] = new_name
    return c


# ---------------------------------------------------------------------------
# 1. Fetch sample apps
# ---------------------------------------------------------------------------
print("Fetching sample apps from GitHub ...")
A = load_msapp_from_api(SAMPLES["combobox"])        # combobox / dropdown / screen / host
B = load_msapp_from_api(SAMPLES["dup"])             # textinput + classic label
C = load_msapp_from_api(SAMPLES["teststudio"])      # button
HW_bytes = gh_get(SAMPLES["helloworld_ctl"])        # HelloWorld Controls/4.json (a Screen with a TextCanvas child)
hw_doc = json.loads(HW_bytes)
hw_top = hw_doc["TopParent"]

# HelloWorld's References (so the TextCanvas label template resolves)
HW_ref = {}
for rf in ("Templates.json", "Themes.json", "ModernThemes.json", "Resources.json", "DataSources.json"):
    try:
        HW_ref[rf] = gh_get(f"src/Persistence.Tests/_TestData/AppsWithYaml/HelloWorld.msapp/References/{rf}")
    except Exception:
        HW_ref[rf] = None


def _find_child(node, tname):
    for c in node.get("Children", []):
        if c.get("Template", {}).get("Name") == tname:
            return c
        r = _find_child(c, tname)
        if r:
            return r
    return None


textcanvas_src = copy.deepcopy(_find_child(hw_top, "PowerApps_CoreControls_TextCanvas"))

# ---------------------------------------------------------------------------
# 2. Build control subtrees
# ---------------------------------------------------------------------------
screen = clone_and_prep("screen", "IntakeScreen", A)

# Labels (TextCanvas)
def make_label(name, text, x, y, w, h, size, color=None, align="Left"):
    lab = copy.deepcopy(textcanvas_src)
    # strip the children (TextCanvas has none) and reset identity
    lab["Name"] = name
    lab["Children"] = []
    # TextCanvas Text rule is a Power Fx string literal -> json.dumps adds the quotes
    set_rule(lab, "Text", json.dumps(text))
    set_rule(lab, "X", str(x))
    set_rule(lab, "Y", str(y))
    set_rule(lab, "Width", str(w))
    set_rule(lab, "Height", str(h))
    set_rule(lab, "Size", str(size))
    set_rule(lab, "Align", f"'TextCanvas.Align'.{align}")
    if color:
        set_rule(lab, "FontColor", color)
    return lab

title = make_label("lblTitle", "Deployment Handshake", 80, 40, 1000, 70, 42, "RGBA(10, 22, 40, 1)")
subtitle = make_label("lblSubtitle",
                      "Automation intake — tell us what to build and we'll scope it for you.",
                      80, 112, 1000, 34, 20, "RGBA(80, 95, 120, 1)")
lbl_pt = make_label("lblProjectType", "1 · What should we automate?", 80, 168, 460, 28, 16, "RGBA(10, 22, 40, 1)")
lbl_vol = make_label("lblVolume", "2 · Estimated monthly volume", 80, 250, 460, 28, 16, "RGBA(10, 22, 40, 1)")
lbl_tl = make_label("lblTimeline", "3 · Target timeline", 80, 332, 460, 28, 16, "RGBA(10, 22, 40, 1)")
lbl_name = make_label("lblName", "Your name", 80, 414, 460, 28, 16, "RGBA(10, 22, 40, 1)")
lbl_email = make_label("lblEmail", "Work email", 80, 498, 460, 28, 16, "RGBA(10, 22, 40, 1)")
lbl_goal = make_label("lblGoal", "Goal / context", 80, 582, 460, 28, 16, "RGBA(10, 22, 40, 1)")
lbl_confirm = make_label("lblConfirm", "", 320, 706, 640, 36, 18, "RGBA(0, 120, 80, 1)")
set_rule(lbl_confirm, "Text", 'If(gSubmitted, "Thanks — we\'ll be in touch within 1 business day.", "")')

# Combobox (editable selection)
def make_combobox(name, items, x, y):
    cb = clone_and_prep("PowerApps_CoreControls_ComboboxCanvas", name, A)
    set_rule(cb, "Items", json.dumps(items))
    set_rule(cb, "X", str(x))
    set_rule(cb, "Y", str(y))
    set_rule(cb, "Width", "420")
    set_rule(cb, "Height", "32")
    set_rule(cb, "ZIndex", "1")
    # uniquify the dataField child name (cloned controls would otherwise collide)
    for ch in cb.get("Children", []):
        if "dataField" in ch.get("Template", {}).get("Name", ""):
            ch["Name"] = name + "_Value"
    # fix descendant Parent names after rename
    fix_parents(cb)
    return cb

cbo_pt = make_combobox("cboProjectType", [
    "Power Automate cloud flow", "Desktop RPA (UI flows)", "Power BI dashboard",
    "Copilot Studio agent", "n8n / custom workflow", "Dataverse data model",
], 80, 198)

# Dropdown (selection)
def make_dropdown(name, items, x, y):
    dd = clone_and_prep("PowerApps_CoreControls_DropdownCanvas", name, A)
    set_rule(dd, "Items", json.dumps(items))
    set_rule(dd, "X", str(x))
    set_rule(dd, "Y", str(y))
    set_rule(dd, "Width", "420")
    set_rule(dd, "Height", "32")
    set_rule(dd, "ZIndex", "2")
    for ch in dd.get("Children", []):
        if "dataField" in ch.get("Template", {}).get("Name", ""):
            ch["Name"] = name + "_Value"
    fix_parents(dd)
    return dd

dd_vol = make_dropdown("ddVolume", ["< 1k / month", "1k–10k / month", "10k–100k / month", "> 100k / month"], 80, 280)
cbo_tl = make_combobox("cboTimeline", ["ASAP (this sprint)", "This quarter", "Exploratory / no date", "Ongoing retainer"], 80, 362)

# TextInput (free text)
def make_textinput(name, hint, x, y, w, h, multiline=False):
    ti = clone_and_prep("text", name, B)
    set_rule(ti, "Default", '""')
    set_rule(ti, "HintText", json.dumps(hint))
    set_rule(ti, "X", str(x))
    set_rule(ti, "Y", str(y))
    set_rule(ti, "Width", str(w))
    set_rule(ti, "Height", str(h))
    set_rule(ti, "ZIndex", "3")
    if multiline:
        set_rule(ti, "Mode", "TextMode.MultiLine")
    return ti

txt_name = make_textinput("txtName", "Jane Doe", 80, 444, 420, 40)
txt_email = make_textinput("txtEmail", "jane@company.com", 80, 528, 420, 40)
txt_goal = make_textinput("txtGoal", "Describe the process you want automated…", 80, 612, 420, 72, multiline=True)

# Button
btn = clone_and_prep("button", "btnSubmit", C)
set_rule(btn, "Text", json.dumps("Send handshake"))
set_rule(btn, "OnSelect", "Set(gSubmitted, true)")
set_rule(btn, "X", "80")
set_rule(btn, "Y", "700")
set_rule(btn, "Width", "200")
set_rule(btn, "Height", "46")
set_rule(btn, "ZIndex", "4")

# ---------------------------------------------------------------------------
# 3. Assemble screen children + reassign ids
# ---------------------------------------------------------------------------
children = [title, subtitle, lbl_pt, cbo_pt, lbl_vol, dd_vol, lbl_tl, cbo_tl,
            lbl_name, txt_name, lbl_email, txt_email, lbl_goal, txt_goal, btn, lbl_confirm]
for i, ch in enumerate(children, start=1):
    ch["ZIndex"] = str(i)
screen["Children"] = children
fix_parents(screen)

# ---------------------------------------------------------------------------
# 4. App (appinfo + Host) from A, then reassign ids consistently
# ---------------------------------------------------------------------------
app_ctl_file = [n for n in A if n == "Controls/1.json"][0]
app_doc = json.loads(A[app_ctl_file])
app_top = app_doc["TopParent"]
# reassign: appinfo=1, Host=2, screen=3, children 4..
counter = reassign_uids(app_top, 1)   # appinfo + host -> 1,2
screen["ControlUniqueId"] = str(counter); counter += 1
for ch in screen["Children"]:
    counter = reassign_uids(ch, counter)

# ---------------------------------------------------------------------------
# 5. Merge References (Templates / Themes / etc.) from all samples
#    Templates.json holds UsedTemplates / PcfTemplates as LISTS keyed by "Name",
#    so merge lists by Name and dicts by key.
# ---------------------------------------------------------------------------
def merge_value(a, b):
    if isinstance(a, dict) and isinstance(b, dict):
        out = dict(a)
        for k, v in b.items():
            out[k] = merge_value(out.get(k), v)
        return out
    if isinstance(a, list) and isinstance(b, list):
        out = list(a)
        for item in b:
            key = item.get("Name") if isinstance(item, dict) and "Name" in item else json.dumps(item, sort_keys=True)
            if not any(((x.get("Name") if isinstance(x, dict) and "Name" in x else json.dumps(x, sort_keys=True)) == key) for x in out):
                out.append(item)
        return out
    return b


def merge_refs(filename, sources):
    result = None
    for s in sources:
        if not s:
            continue
        try:
            obj = json.loads(s)
        except Exception:
            continue
        result = obj if result is None else merge_value(result, obj)
    return result


for rf in ("Templates.json", "Themes.json", "ModernThemes.json", "Resources.json", "DataSources.json"):
    merged = merge_refs(rf, [A.get(f"References/{rf}"), B.get(f"References/{rf}"),
                             C.get(f"References/{rf}"), HW_ref.get(rf)])
    if merged is not None:
        A[f"References/{rf}"] = json.dumps(merged, ensure_ascii=False).encode("utf-8")

# ---------------------------------------------------------------------------
# 6. Update Properties.json + PublishInfo.json
# ---------------------------------------------------------------------------
props = json.loads(A["Properties.json"])
props["Name"] = "DeploymentHandshake.msapp"
props["Id"] = str(uuid.uuid4())
props["FileID"] = str(uuid.uuid4())
# recompute ControlCount
def count_controls(node, acc):
    t = node.get("Template", {}).get("Name")
    if t:
        acc[t] = acc.get(t, 0) + 1
    for c in node.get("Children", []):
        count_controls(c, acc)

acc = {}
count_controls(screen, acc)
count_controls(app_top, acc)
props["ControlCount"] = acc
A["Properties.json"] = json.dumps(props, indent=2, ensure_ascii=False).encode("utf-8")

pub = json.loads(A["Resources/PublishInfo.json"])
pub["AppName"] = "DeploymentHandshake"
A["Resources/PublishInfo.json"] = json.dumps(pub, ensure_ascii=False).encode("utf-8")

# ---------------------------------------------------------------------------
# 7. Write the .msapp (back-slash separators, drop stale Src YAML)
# ---------------------------------------------------------------------------
# Replace the screen control file (Controls/4.json) and appinfo (Controls/1.json)
A["Controls/4.json"] = json.dumps({"TopParent": screen}, ensure_ascii=False).encode("utf-8")
A["Controls/1.json"] = json.dumps(app_doc, ensure_ascii=False).encode("utf-8")
# Drop Src/* (Studio regenerates from Controls) and stale checksum.json to avoid
# mismatch warnings on open.
for k in list(A.keys()):
    if k.startswith("Src/") or k.endswith("checksum.json"):
        del A[k]

with zipfile.ZipFile(OUT_MSAPP, "w", zipfile.ZIP_DEFLATED) as z:
    for norm_name, data in A.items():
        z.writestr(norm_name.replace("/", "\\"), data)

print(f"Wrote {OUT_MSAPP} ({os.path.getsize(OUT_MSAPP)} bytes)")
print("ControlCount:", json.dumps(acc))
