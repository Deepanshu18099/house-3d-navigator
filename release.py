"""Build every git branch into dist/branches/<branch>.html and the branch-tree shell into dist/index.html."""
import json, os, re, shutil, subprocess, tempfile

ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, 'dist')


def git(*args):
    return subprocess.check_output(['git', '-C', ROOT, *args], text=True).strip()


shutil.rmtree(DIST, ignore_errors=True)
os.makedirs(os.path.join(DIST, 'branches'))
meta = []
for b in git('for-each-ref', '--format=%(refname:short)', 'refs/heads').split():
    if b == 'gh-pages' or not git('ls-tree', '--name-only', b, 'branch.json'):
        continue   # the published site, or any branch that is not a design variant
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]*', b):
        raise SystemExit(f'branch name {b!r}: use lowercase letters, digits and hyphens')
    tmp = tempfile.mkdtemp()
    subprocess.run(f"git -C '{ROOT}' archive {b} | tar -x -C '{tmp}'", shell=True, check=True)
    subprocess.run(['bash', os.path.join(tmp, 'build.sh'), os.path.join(DIST, 'branches', b + '.html')], check=True, stdout=subprocess.DEVNULL)
    info = json.load(open(os.path.join(tmp, 'branch.json')))
    parent = info.get('parent')
    info.update(name=b, date=git('log', '-1', '--format=%cs', b), subject=git('log', '-1', '--format=%s', b),
                commits=int(git('rev-list', '--count', '--no-merges', f'{parent}..{b}' if parent else b)))
    meta.append(info)
    shutil.rmtree(tmp)
shell = open(os.path.join(ROOT, 'shell.html')).read()
data = json.dumps(meta, ensure_ascii=False).replace('</', '<\\/')
open(os.path.join(DIST, 'index.html'), 'w').write(shell.replace('/*BRANCHES*/[]', data))
for m in meta:
    print(m['name'], '<-', m.get('parent'), m['commits'], 'commits')
