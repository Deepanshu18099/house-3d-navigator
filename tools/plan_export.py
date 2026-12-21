# export the 2D plan sheets of a built page: plan_export.py page.html outprefix kpx [sheets]
import sys, asyncio, base64
from playwright.async_api import async_playwright
V='/home/claude/vendor/node_modules/three'
page,outp,kpx=sys.argv[1],sys.argv[2],float(sys.argv[3]); sheets=sys.argv[4].split(',') if len(sys.argv)>4 else ['0','1','s']
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    pg=await b.new_page(viewport={'width':1280,'height':760})
    logs=[]; pg.on('pageerror',lambda e: logs.append('PAGEERROR: '+str(e))); pg.on('console',lambda m: m.type=='error' and logs.append('console: '+m.text))
    async def route(r):
      u=r.request.url
      if 'cdn.jsdelivr.net/npm/three@0.169.0/' in u: await r.fulfill(path=V+'/'+u.split('three@0.169.0/')[1],content_type='application/javascript')
      elif 'fonts.g' in u: await r.abort()
      else: await r.continue_()
    await pg.route('**/*',route)
    await pg.goto('file://'+page)
    await pg.wait_for_function('window.__ready===true',timeout=120000)
    for s in sheets:
      d=await pg.evaluate(f"__plan.png({repr(s) if s=='s' else s},{kpx})")
      open(f'{outp}-{s}.png','wb').write(base64.b64decode(d.split(',')[1])); print('saved',s)
    for l in logs: print(l)
    await b.close()
asyncio.run(main())
