# Nationwide Positioning Phase 1 Implementation Plan

> **For agentic workers:** Execute this plan task by task and verify each task before moving to the next. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the cross-border family page and English homepage describe a nationwide China-related practice without removing Shanghai as the real office and professional identity.

**Architecture:** Modify metadata only on two existing HTML files. Keep all visible page structure, URLs, law-firm facts, case locations and existing homepage changes unchanged. Each task edits one page and is verified independently.

**Tech Stack:** Static HTML, JSON-LD, Python validation, Playwright for visual checks.

**Spec:** User-approved processing note in this thread dated 2026-12-07.

## Global Constraints

- Modify only `cross-border-family.html` and `english.html`.
- Do not change `index.html`; its pending nationwide-positioning changes are already complete.
- Do not change H1s, URLs, law-firm names, office addresses, roles, case locations, page structure or CSS.
- Do not modify `meta keywords` in this phase.
- Preserve the existing Shanghai identity and only clarify that service is not limited to Shanghai.
- Do not commit, push or publish without separate user approval.
- Use `apply_patch` for HTML edits.

## Execution Timeline

Estimated active work time: **25-30 minutes**. This estimate excludes the user's review time and GitHub Pages deployment time.

| Time | Work |
|---|---|
| 0-5 min | Read current metadata and confirm the exact lines to change. |
| 5-10 min | Task 1: update the cross-border family title, descriptions and structured-data headline; run the targeted check. |
| 10-13 min | Task 2: update both English homepage descriptions; run the targeted check. |
| 13-22 min | Task 3: run integrity checks for encoding, JSON-LD and internal links. |
| 22-28 min | Task 3: check desktop and mobile layout with Playwright and review screenshots. |
| 28-30 min | Review the final diff and write the completion report. |

Checkpoint rule:

- If Task 1 validation fails, stop before Task 2 and fix only Task 1.
- If Task 2 validation fails, stop before visual checks and fix only Task 2.
- If browser verification cannot run, report the blocker rather than claiming visual verification passed.
- No production deployment occurs in this timeline.

---

### Task 1: Update cross-border family metadata

**Files:**
- Modify: `cross-border-family.html:9`
- Modify: `cross-border-family.html:10`
- Modify: `cross-border-family.html:14`
- Modify: `cross-border-family.html:15`
- Modify: `cross-border-family.html:171`

**Interfaces:**
- Consumes: Existing page metadata and `NewsArticle`/`Article` JSON-LD structure.
- Produces: Consistent page title, Open Graph title and structured-data headline for later validation.

- [x] **Step 1: Verify the new metadata is not present yet**

```powershell
@'
from pathlib import Path
p=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3\cross-border-family.html')
t=p.read_text(encoding='utf-8-sig')
assert '跨境婚姻家事实务｜上海涉外婚姻律师 · 服务全国' in t
assert '服务不限于上海，异地及境外当事人可先远程沟通。' in t
'@ | python -X utf8 -
```

Expected: FAIL because the title and scope sentence have not been added.

- [x] **Step 2: Update the page title and Open Graph title**

Change the existing values to:

```html
<title>跨境婚姻家事实务｜上海涉外婚姻律师 · 服务全国</title>
<meta property="og:title" content="跨境婚姻家事实务｜上海涉外婚姻律师 · 服务全国" />
```

- [x] **Step 3: Add the nationwide scope sentence to descriptions**

Append this exact sentence to both the `meta name="description"` and `og:description` values:

```text
服务不限于上海，异地及境外当事人可先远程沟通。
```

- [x] **Step 4: Synchronize the structured-data headline**

Replace the existing `"headline": "跨境婚姻家事法律问题解析"` value with:

```json
"headline": "跨境婚姻家事实务｜上海涉外婚姻律师 · 服务全国"
```

- [x] **Step 5: Verify the page metadata and JSON-LD**

```powershell
@'
from pathlib import Path
from bs4 import BeautifulSoup
import json
p=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3\cross-border-family.html')
t=p.read_text(encoding='utf-8-sig')
s=BeautifulSoup(t,'html.parser')
expected='跨境婚姻家事实务｜上海涉外婚姻律师 · 服务全国'
assert s.title.get_text(strip=True)==expected
assert s.select_one('meta[property="og:title"]')['content']==expected
assert '服务不限于上海，异地及境外当事人可先远程沟通。' in s.select_one('meta[name="description"]')['content']
assert '服务不限于上海，异地及境外当事人可先远程沟通。' in s.select_one('meta[property="og:description"]')['content']
headlines=[]
for tag in s.find_all('script',type='application/ld+json'):
    data=json.loads(tag.string or '')
    if isinstance(data,dict) and 'headline' in data:
        headlines.append(data['headline'])
    graph=data.get('@graph',[]) if isinstance(data,dict) else []
    headlines.extend(x.get('headline') for x in graph if isinstance(x,dict) and x.get('headline'))
assert expected in headlines
assert '跨境婚姻家事实务' in s.find('h1').get_text(' ',strip=True)
print('TASK_1_OK')
'@ | python -X utf8 -
```

Expected: `TASK_1_OK`

---

### Task 2: Update English homepage search descriptions

**Files:**
- Modify: `english.html:10`
- Modify: `english.html:18`

**Interfaces:**
- Consumes: Existing English homepage metadata and previously approved hero/footer changes.
- Produces: One consistent English search/social description that retains Shanghai but states China-wide and overseas service.

- [x] **Step 1: Verify the new description is not present yet**

```powershell
@'
from pathlib import Path
p=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3\english.html')
t=p.read_text(encoding='utf-8-sig')
expected='Shanghai-based bilingual lawyer for China-related inheritance, divorce and asset matters, serving clients across China and overseas.'
assert expected in t
'@ | python -X utf8 -
```

Expected: FAIL because the existing text begins with `Shanghai lawyer for...`.

- [x] **Step 2: Replace both descriptions**

Use this exact value for both `meta name="description"` and `og:description`:

```html
Shanghai-based bilingual lawyer for China-related inheritance, divorce and asset matters, serving clients across China and overseas.
```

- [x] **Step 3: Verify both descriptions match**

```powershell
@'
from pathlib import Path
from bs4 import BeautifulSoup
p=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3\english.html')
s=BeautifulSoup(p.read_text(encoding='utf-8-sig'),'html.parser')
expected='Shanghai-based bilingual lawyer for China-related inheritance, divorce and asset matters, serving clients across China and overseas.'
assert s.select_one('meta[name="description"]')['content']==expected
assert s.select_one('meta[property="og:description"]')['content']==expected
print('TASK_2_OK')
'@ | python -X utf8 -
```

Expected: `TASK_2_OK`

---

### Task 3: Validate both pages and visual behavior

**Files:**
- Verify: `cross-border-family.html`
- Verify: `english.html`
- Verify unchanged: `index.html`

**Interfaces:**
- Consumes: Outputs from Tasks 1 and 2.
- Produces: Evidence that metadata, JSON-LD, links and mobile/desktop layout remain valid.

- [x] **Step 1: Run repository integrity checks**

```powershell
@'
from pathlib import Path
from bs4 import BeautifulSoup
from urllib.parse import urlparse, unquote
import json,re
root=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3')
files=[root/'index.html',root/'english.html',root/'cross-border-family.html']
for f in files:
    t=f.read_text(encoding='utf-8-sig')
    assert not re.search(r'(?<![\\])u[0-9A-Fa-f]{4}|�|锟斤拷',t), f.name
    s=BeautifulSoup(t,'html.parser')
    for tag in s.find_all('script',type='application/ld+json'):
        json.loads(tag.string or '')
    for a in s.find_all('a',href=True):
        h=a['href'].strip(); p=urlparse(h)
        if p.scheme in ('http','https','mailto','tel','javascript','data') or not h or h.startswith('#'):
            continue
        path=unquote(p.path)
        target=root/path.lstrip('/') if path.startswith('/') else (f.parent/path)
        if path.endswith('/'):
            target=target/'index.html'
        assert target.exists(), (f.name,h)
print('INTEGRITY_OK')
'@ | python -X utf8 -
git -c safe.directory="C:/Users/Elsa Jia/Documents/律师/website-v3" diff --check
```

Expected: `INTEGRITY_OK` with no diff-check errors.

- [x] **Step 2: Check desktop and mobile layout with Playwright**

Start a local server from `website-v3`, then open:

```text
http://127.0.0.1:8771/cross-border-family.html
http://127.0.0.1:8771/english.html
```

For each page, verify:

```javascript
() => ({
  noHorizontalOverflow: document.documentElement.scrollWidth === document.documentElement.clientWidth,
  oneH1: document.querySelectorAll('h1').length === 1,
  title: document.title
})
```

Expected:

- `noHorizontalOverflow: true`
- `oneH1: true`
- Chinese title matches the approved title.

- [x] **Step 3: Review the final diff**

```powershell
git -c safe.directory="C:/Users/Elsa Jia/Documents/律师/website-v3" diff -- english.html cross-border-family.html
```

Expected:

- `cross-border-family.html` changes only title, descriptions and structured-data headline.
- `english.html` changes only the two description fields within this task; earlier approved homepage changes remain intact.
- No URL, H1, address, role, case location or keyword changes.

- [x] **Step 4: Stop without publishing**

Report completed checks and the exact modified files. Do not commit or push.
