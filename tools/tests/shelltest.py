import asyncio, subprocess, time
from playwright.async_api import async_playwright
V='/home/claude/vendor/node_modules/three'
srv=subprocess.Popen(['python3','-m','http.server','8765','--bind','127.0.0.1'],cwd='/home/claude/house/dist',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-proxy-server'])
    pg=await b.new_page(viewport={'width':1280,'height':760})
    logs=[];pg.on('pageerror',lambda e: logs.append('PAGEERROR '+str(e)))
    async def route(r):
      u=r.request.url
      if 'cdn.jsdelivr.net/npm/three@0.169.0/' in u: await r.fulfill(path=V+'/'+u.split('three@0.169.0/')[1],content_type='application/javascript')
      elif 'fonts.g' in u: await r.abort()
      else: await r.continue_()
    await pg.route('**/*',route)
    await pg.goto('http://127.0.0.1:8765/index.html')
    fr=lambda: pg.frame_locator('#view')
    async def ready():
      for i in range(300):
        ok=await pg.evaluate("(()=>{try{return !!document.getElementById('view').contentWindow.__ready}catch(e){return 'x'}})()")
        if ok is True: return True
        await pg.wait_for_timeout(300)
      return False
    print('ready main',await ready())
    await pg.evaluate("(()=>{const w=document.getElementById('view').contentWindow;w.document.getElementById('start').style.display='none';const S=45.5,X=p=>(p-608)/S,Z=p=>(p-192)/S;w.__nav.place(23.5,11.5,1.5,23,2,0.15);})()")
    await pg.wait_for_timeout(1500)
    await pg.click('#pill'); await pg.wait_for_timeout(400)
    await pg.screenshot(path='shots/shell1.png')
    await pg.click('button.node >> text=mirror-stairs'); await pg.wait_for_timeout(500)
    print('ready mirror',await ready())
    await pg.wait_for_timeout(2500)
    print('hash',await pg.evaluate('location.hash'), 'pos',await pg.evaluate("(()=>{const P=document.getElementById('view').contentWindow.__nav.P;return [P.x.toFixed(1),P.z.toFixed(1)]})()"))
    await pg.screenshot(path='shots/shell2.png')
    print(logs[:5]); await b.close()
asyncio.run(main()); srv.terminate()
