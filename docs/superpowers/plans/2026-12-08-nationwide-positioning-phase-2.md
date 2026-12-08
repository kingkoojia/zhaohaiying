# Nationwide Positioning Phase 2 Implementation Plan

**Goal:** Reinforce the approved nationwide service positioning on the Chinese and English lawyer-profile pages and add a client-facing FAQ about engaging the lawyer from outside Shanghai.

**Architecture:** Add one concise service-scope badge to each lawyer profile page. Extend the existing Chinese and English homepage FAQ sections and their FAQPage JSON-LD so visible answers and structured data remain identical.

**Tech Stack:** Static HTML, JSON-LD, Python validation, Playwright responsive checks.

**Spec:** Approved three-day nationwide positioning plan in this thread, dated 2026-12-07.

## Global Constraints

- Modify only `zhao-haiying/index.html`, `en-zhao-haiying/index.html`, `index.html` and `english.html`.
- Preserve all existing Shanghai law-firm names, offices, roles, case locations and URLs.
- Do not modify existing remote-service wording or exception notes from Phase 1.
- Keep visible FAQ answers and FAQPage JSON-LD identical.
- Do not commit, push or publish without separate user approval.
- Use `apply_patch` for HTML edits.

## Execution Timeline

Estimated active work: **20-30 minutes**.

- 0-5 minutes: add and verify profile-page service-scope badges.
- 5-15 minutes: add and verify Chinese FAQ visible content and JSON-LD.
- 15-22 minutes: add and verify English FAQ visible content and JSON-LD.
- 22-30 minutes: run full integrity checks and desktop/mobile verification.

---

### Task 1: Add nationwide service badges to lawyer profiles

**Files:**
- Modify: `zhao-haiying/index.html`
- Modify: `en-zhao-haiying/index.html`

**Exact copy:**
- Chinese badge: `立足上海 · 服务全国`
- English badge: `Based in Shanghai · Serving clients nationwide`

- [x] **Step 1: Verify the badges are absent**

```powershell
@'
from pathlib import Path
root=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3')
assert '立足上海 · 服务全国' not in (root/'zhao-haiying/index.html').read_text(encoding='utf-8-sig')
assert 'Based in Shanghai · Serving clients nationwide' not in (root/'en-zhao-haiying/index.html').read_text(encoding='utf-8-sig')
'@ | python -X utf8 -
```

Expected: PASS for the absence baseline.

- [x] **Step 2: Add the badges**

Add `<span>立足上海 · 服务全国</span>` to the Chinese `hero-badges` container and `<span>Based in Shanghai · Serving clients nationwide</span>` to the English `hero-badges` container.

- [x] **Step 3: Verify one badge exists per language**

```powershell
@'
from pathlib import Path
root=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3')
assert (root/'zhao-haiying/index.html').read_text(encoding='utf-8-sig').count('立足上海 · 服务全国')==1
assert (root/'en-zhao-haiying/index.html').read_text(encoding='utf-8-sig').count('Based in Shanghai · Serving clients nationwide')==1
print('PROFILE_BADGES_OK')
'@ | python -X utf8 -
```

Expected: `PROFILE_BADGES_OK`

---

### Task 2: Add Chinese off-Shanghai FAQ

**Files:**
- Modify: `index.html`

**Exact question:** `人不在上海，可以委托赵海英律师办理吗？`

**Exact answer:** `可以。赵海英律师在上海执业，服务不限于上海。异地法院、异地财产和境外当事人可先远程沟通；具体能否全程远程办理、是否需要本人到场，根据程序和受理机构规则确认。`

- [x] **Step 1: Verify the question is absent**

```powershell
@'
from pathlib import Path
t=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3\index.html').read_text(encoding='utf-8-sig')
assert '人不在上海，可以委托赵海英律师办理吗？' not in t
'@ | python -X utf8 -
```

Expected: PASS for the absence baseline.

- [x] **Step 2: Add the visible FAQ item**

Add a `faq-item fade-in` block using the exact question and answer after the existing “人在国外，能否委托律师办理中国的继承？” item.

- [x] **Step 3: Add the same question and answer to FAQPage JSON-LD**

Add one `Question` object to the existing `FAQPage.mainEntity` array.

- [x] **Step 4: Verify visible text and JSON-LD agree**

```powershell
@'
from pathlib import Path
from bs4 import BeautifulSoup
import json
p=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3\index.html')
t=p.read_text(encoding='utf-8-sig'); s=BeautifulSoup(t,'html.parser')
q='人不在上海，可以委托赵海英律师办理吗？'
a='可以。赵海英律师在上海执业，服务不限于上海。异地法院、异地财产和境外当事人可先远程沟通；具体能否全程远程办理、是否需要本人到场，根据程序和受理机构规则确认。'
schema=[]
for tag in s.find_all('script',type='application/ld+json'):
 data=json.loads(tag.string or '')
 if data.get('@type')=='FAQPage': schema.extend(x['acceptedAnswer']['text'] for x in data['mainEntity'] if x.get('name')==q)
visible=[x.find_next_sibling('div',class_='faq-answer').get_text(' ',strip=True) for x in s.select('.faq-question') if x.get_text(' ',strip=True)==q]
assert schema==[a] and visible==[a]
print('ZH_FAQ_OK')
'@ | python -X utf8 -
```

Expected: `ZH_FAQ_OK`

---

### Task 3: Add English off-Shanghai FAQ

**Files:**
- Modify: `english.html`

**Exact question:** `Can I engage Zhao Haiying if I am not in Shanghai?`

**Exact answer:** `Yes. Her practice is based in Shanghai and is not limited to local clients. Clients elsewhere in China and abroad can start with a remote consultation; whether the entire matter can be handled remotely, and whether personal attendance is required, depends on the procedure and the receiving body's rules.`

- [x] **Step 1: Verify the question is absent**

```powershell
@'
from pathlib import Path
t=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3\english.html').read_text(encoding='utf-8-sig')
assert 'Can I engage Zhao Haiying if I am not in Shanghai?' not in t
'@ | python -X utf8 -
```

Expected: PASS for the absence baseline.

- [x] **Step 2: Add the visible FAQ item**

Add a `faq-item fade-in` block using the exact question and answer before the existing remote-steps question.

- [x] **Step 3: Add the same question and answer to FAQPage JSON-LD**

Add one `Question` object to the existing `FAQPage.mainEntity` array.

- [x] **Step 4: Verify visible text and JSON-LD agree**

```powershell
@'
from pathlib import Path
from bs4 import BeautifulSoup
import json
p=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3\english.html')
t=p.read_text(encoding='utf-8-sig'); s=BeautifulSoup(t,'html.parser')
q='Can I engage Zhao Haiying if I am not in Shanghai?'
a="Yes. Her practice is based in Shanghai and is not limited to local clients. Clients elsewhere in China and abroad can start with a remote consultation; whether the entire matter can be handled remotely, and whether personal attendance is required, depends on the procedure and the receiving body's rules."
schema=[]
for tag in s.find_all('script',type='application/ld+json'):
 data=json.loads(tag.string or '')
 if data.get('@type')=='FAQPage': schema.extend(x['acceptedAnswer']['text'] for x in data['mainEntity'] if x.get('name')==q)
visible=[x.find_next_sibling('div',class_='faq-answer').get_text(' ',strip=True) for x in s.select('.faq-question') if x.get_text(' ',strip=True)==q]
assert schema==[a] and visible==[a]
print('EN_FAQ_OK')
'@ | python -X utf8 -
```

Expected: `EN_FAQ_OK`

---

### Task 4: Full-page verification

**Files:**
- Verify: `zhao-haiying/index.html`
- Verify: `en-zhao-haiying/index.html`
- Verify: `index.html`
- Verify: `english.html`

- [x] **Step 1: Run site-wide HTML integrity checks**

```powershell
@'
from pathlib import Path
from bs4 import BeautifulSoup
from urllib.parse import urlparse, unquote
import json,re
root=Path(r'C:\Users\Elsa Jia\Documents\律师\website-v3')
htmls=sorted(p for p in root.rglob('*.html') if '.git' not in p.parts)
broken=[]; assets=[]; json_errors=[]; mojibake=[]
for f in htmls:
 t=f.read_text(encoding='utf-8-sig')
 if re.search(r'(?<![\\])u[0-9A-Fa-f]{4}|�|锟斤拷',t): mojibake.append(str(f.relative_to(root)))
 s=BeautifulSoup(t,'html.parser')
 for tag in s.find_all('script',type='application/ld+json'):
  try: json.loads(tag.string or '')
  except Exception as e: json_errors.append((str(f.relative_to(root)),str(e)))
 for a in s.find_all('a',href=True):
  h=a['href'].strip(); p=urlparse(h)
  if p.scheme in ('http','https','mailto','tel','javascript','data') or not h or h.startswith('#'): continue
  path=unquote(p.path); target=root/path.lstrip('/') if path.startswith('/') else (f.parent/path)
  if path.endswith('/'): target=target/'index.html'
  if not target.exists(): broken.append((str(f.relative_to(root)),h))
 for tag,attr in [('img','src'),('script','src'),('link','href')]:
  for el in s.find_all(tag):
   v=el.get(attr)
   if not v: continue
   p=urlparse(v)
   if p.scheme in ('http','https','data','mailto','tel','javascript') or not p.path: continue
   path=unquote(p.path); target=root/path.lstrip('/') if path.startswith('/') else (f.parent/path)
   if not target.exists(): assets.append((str(f.relative_to(root)),v))
assert not broken and not assets and not json_errors and not mojibake
print('INTEGRITY_OK',len(htmls))
'@ | python -X utf8 -
```

Expected: `INTEGRITY_OK 101`

- [x] **Step 2: Check desktop and mobile layouts with Playwright**

Open the four pages on desktop and 360px mobile. Confirm:

- no horizontal overflow;
- one H1 per page;
- new profile badges are visible;
- FAQ questions can be opened and show the new answers.

- [x] **Step 3: Review the final diff**

```powershell
git -c safe.directory="C:/Users/Elsa Jia/Documents/律师/website-v3" diff -- zhao-haiying/index.html en-zhao-haiying/index.html index.html english.html
```

Expected: only the approved badges and two FAQ entries are added.

- [x] **Step 4: Stop without publishing**

Report results and wait for user approval before committing or pushing.
