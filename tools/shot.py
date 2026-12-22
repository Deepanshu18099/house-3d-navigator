import sys, json, asyncio, os
from playwright.async_api import async_playwright
V='/home/claude/vendor/node_modules/three'
shots=json.loads(sys.argv[1]) if len(sys.argv)>1 else []
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    _e=__import__('os').environ;_m=_e.get('MOBILE')=='1'
    pg=await b.new_page(viewport={'width':int(_e.get('VW','1280')),'height':int(_e.get('VH','760'))},has_touch=_m,is_mobile=_m,device_scale_factor=2 if _m else 1)
    logs=[]
    pg.on('console',lambda m: logs.append(m.type+': '+m.text))
    pg.on('pageerror',lambda e: logs.append('PAGEERROR: '+str(e)))
    async def route(r):
      u=r.request.url
      if 'cdn.jsdelivr.net/npm/three@0.169.0/' in u:
        path=V+'/'+u.split('three@0.169.0/')[1]
        await r.fulfill(path=path,content_type='application/javascript')
      elif 'fonts.g' in u: await r.abort()
      else: await r.continue_()
    await pg.route('**/*',route)
    await pg.goto('file:///home/claude/house/index.html')
    try: await pg.wait_for_function('window.__ready===true',timeout=90000)
    except Exception as e: logs.append('TIMEOUT '+str(e))
    for l in logs[:30]: print(l)
    await pg.evaluate("document.getElementById('start').style.display='none'")
    for s in shots:
      name=s[0]; js=open(s[1][1:]).read() if s[1].startswith("@") else s[1]
      await pg.evaluate(js)
      await pg.wait_for_timeout(s[2] if len(s)>2 else 1500)
      await pg.screenshot(path=f'/home/claude/house/shots/{name}.png')
      print("shot",name)
      lg=await pg.evaluate("window.__log||[]")
      for l in lg: print(l)
    for l in logs[30:60]: print(l)
    for l in logs: 
      if "PAGEERROR" in l: print(l)
    await b.close()
asyncio.run(main())
