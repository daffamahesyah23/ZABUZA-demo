"""Verify the distributable standalone HTML, keyboard menus, canvas, and local saves."""
import os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
path=Path(sys.argv[1]).resolve()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox'])
    ctx=b.new_context(viewport={'width':1280,'height':720})
    p=ctx.new_page();p.set_default_timeout(6000)
    errors=[];remote=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('request',lambda r: remote.append(r.url) if r.url.startswith(('http:','https:')) and r.url!='https://standalone.test/play' else None)
    # Managed Chromium blocks file URLs. Fulfill the single HTML document in
    # memory, reject every external asset request, and exercise its native code.
    origin='https://standalone.test/play'
    p.route(origin,lambda route:route.fulfill(content_type='text/html',body=path.read_bytes()))
    p.goto(origin,timeout=60000);p.evaluate('document.fonts.ready')
    assert p.locator('[data-act=continue]').is_disabled()
    p.locator('#fullscreen').click();assert p.evaluate('!!document.fullscreenElement')
    p.locator('#fullscreen').click();assert not p.evaluate('!!document.fullscreenElement')
    p.locator('#mute').click();assert p.locator('#mute').get_attribute('aria-label')=='Unmute audio'
    p.locator('[data-act=settings]').click();p.locator('[data-setting=instant]').check();p.locator('[data-setting=reduced]').check();p.locator('[data-act=back]').click()
    p.locator('[data-act=new]').focus();p.keyboard.press('Enter');p.wait_for_selector('#caption')
    for _ in range(3):p.keyboard.press('e')
    p.wait_for_selector('#caption',state='hidden')
    p.keyboard.down('d');p.wait_for_timeout(1100);p.keyboard.up('d')
    p.wait_for_selector('#prompt');assert 'letter' in p.locator('#prompt').inner_text().lower()
    p.keyboard.press('e');p.keyboard.press('e');p.keyboard.press('e')
    p.keyboard.press('Escape');p.locator('[data-act=menu]').click();p.reload(timeout=60000);p.locator('[data-act=continue]').click()
    p.wait_for_selector('#location');assert 'Meet Daffa' in p.locator('#goal').inner_text()
    assert p.evaluate("document.fonts.check('18px Pixel')&&getComputedStyle(document.getElementById('location')).fontFamily.includes('Pixel')")
    p.set_viewport_size({'width':390,'height':844});p.keyboard.press('Escape');p.locator('[data-act=menu]').click()
    for locator in ['#titleMenu','#menuFooter','[data-act=new]']:
        r=p.locator(locator).bounding_box();assert 0<=r['x'] and r['x']+r['width']<=391 and r['y']>=0 and r['y']+r['height']<=845,(locator,r)
    p.locator('#slotChoice').click();p.locator('[data-act=slot-2]').click()
    assert p.locator('[data-act=continue]').is_disabled()
    p.locator('[data-act=settings]').click();p.locator('[data-act=language]').click()
    p.locator('[data-act=back]').click();assert p.evaluate('document.documentElement.lang')=='id'
    p.reload(timeout=60000);assert p.evaluate('document.documentElement.lang')=='id'
    p.locator('#slotChoice').click();p.locator('[data-act=slot-1]').click()
    assert p.locator('[data-act=continue]').is_enabled()
    assert not errors,errors
    assert not remote,remote
    print('PASS self-contained single-document launch, local saved letter and Continue, keyboard, fonts, fullscreen enter/exit, portrait bounds, zero external requests')
    b.close()
