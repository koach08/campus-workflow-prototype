"""Offline browser regression, requiring an existing Playwright installation.
Run: python3 qa.py (no external services, data, or screenshot writes).
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
def check_width(page,width,where):
 assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(where,width,page.evaluate("document.documentElement.scrollWidth"))
def campus(page,width,out):
 page.goto((root/'index.html').as_uri());page.wait_for_selector('#main .role-summary')
 assert '教員' in page.locator('#heading').inner_text()
 assert page.get_by_text('3件の要対応',exact=True).is_visible()
 page.get_by_role('button',name='既読にする').first.click();assert page.get_by_text('3件の要対応',exact=True).is_visible()
 page.get_by_role('button',name='対応済みにする').first.click();assert page.get_by_text('2件の要対応',exact=True).is_visible()
 page.locator('#role').select_option('staff');assert page.get_by_text('3件の要対応',exact=True).is_visible()
 page.locator('#role').select_option('faculty');assert page.get_by_text('2件の要対応',exact=True).is_visible()
 page.locator('[data-page=workflow]').click();page.get_by_role('button',name='架空申請を提出する').click()
 assert page.get_by_text('確認待ち',exact=True).is_visible();assert page.get_by_role('button',name='確認して承認').count()==0
 check_width(page,width,'faculty workflow')
 page.locator('#role').select_option('teaching');assert page.get_by_text('まだ申請はありません。').is_visible()
 page.locator('#role').select_option('staff');assert page.get_by_role('button',name='架空申請を提出する').count()==0
 page.get_by_role('button',name='日程・書類を差し戻す').click();assert page.get_by_text('差し戻し',exact=True).is_visible()
 page.locator('#role').select_option('faculty');page.get_by_role('button',name='修正版を再提出（架空）').click()
 page.locator('#role').select_option('staff');page.get_by_role('button',name='確認して承認').click()
 assert page.get_by_text('承認済み（架空）',exact=True).is_visible()
 page.locator('#role').select_option('faculty');assert page.get_by_text('承認済み（架空）',exact=True).is_visible()
 # Original functions remain.
 page.locator('[data-page=docs]').click();page.get_by_label('資料を検索').fill('旅費');assert page.get_by_role('button',name='旅費申請の手引き').count()==1
 page.get_by_label('業務相談の質問').fill('出張の旅費申請はいつ？');page.get_by_role('button',name='相談する').click();assert '5営業日前' in page.locator('#answer').inner_text()
 page.locator('[data-page=rooms]').click();page.get_by_role('button',name='仮予約').click();assert page.get_by_text('重複予約のため登録できません。').is_visible()
 page.locator('#role').select_option('staff');page.locator('[data-page=publish]').click();page.get_by_label('資料の種類').select_option('人事ZIPダミー');page.get_by_label('配布対象・権限').select_option('restricted');page.get_by_role('button',name='架空資料を登録する').click()
 page.locator('#role').select_option('faculty');assert page.locator('[data-page=publish]').is_hidden()
 page.locator('[data-page=docs]').click();page.get_by_label('資料を検索').fill('人事ZIP');assert page.get_by_text('閲覧可能な一致資料はありません。').is_visible()
 for view in ['today','workflow','committee','docs','calendar','rooms','approval','messages','emergency','settings']:
  page.locator('[data-page='+view+']').click();check_width(page,width,view)
with sync_playwright() as pw:
 chrome=Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
 browser=pw.chromium.launch(**({"executable_path":str(chrome)} if chrome.exists() else {}),headless=True)
 for width in [320,390,768,1440]:
  ctx=browser.new_context(viewport={"width":width,"height":900},offline=True)
  page=ctx.new_page();errors=[];network=[]
  page.on("pageerror",lambda e:errors.append(str(e)))
  page.on("request",lambda r:network.append(r.url) if r.url.startswith("http") else None)
  campus(page,width,root)
  assert not errors,errors
  assert not network,network
  print(width,"PASS",flush=True)
  ctx.close()
 browser.close()
