import base64,gzip,hashlib,json,pathlib,subprocess
from pathlib import Path
root=Path(__file__).resolve().parent
import os
os.chdir(root)
manifest=json.loads(Path('manifest.json').read_text())
def match(b,meta):
 assert len(b)==meta['bytes'] and hashlib.sha256(b).hexdigest()==meta['sha256']
subprocess.run(['g++','-O3','-std=c++17','central_m2.cpp','-o','central_m2.replay'],check=True)
out=subprocess.check_output(['./central_m2.replay'])
assert out==Path('central_m2.out').read_bytes()
print('categories MATCH',flush=True)
subprocess.run(['g++','-O3','-std=c++17','rank_rup_check.cpp','-o','rank_rup_check.replay'],check=True)
modules={}
for kind,name in [('rank','central_m2_rank_cells.py'),('full','central_m2_rank_full.py')]:
 ns={'__name__':'replay_module'}
 src=Path(name).read_text().replace('from pysat.solvers import Solver','')
 exec(compile(src,name,'exec'),ns)
 modules[kind]=ns
for n,v in manifest['raw'].items():
 stem=n.removesuffix('.drat')
 kind=stem.split('-')[-2]; case=int(stem.split('-')[-1])
 ns=modules[kind]; nv,C,G,L=ns['gen'](ns['cats'][case])
 inp=Path(stem+'.replay.cnf')
 with inp.open('w') as f:
  print('p cnf',nv,len(C),file=f)
  for c in C: print(*c,0,file=f)
 match(inp.read_bytes(),v['cnf'])
 packed=base64.b64decode(Path(v['path']).read_text()); match(packed,v['gzip'])
 proof=gzip.decompress(packed);match(proof,v['rup'])
 p=Path(stem+'.replay.rup');p.write_bytes(proof)
 out=subprocess.check_output(['./rank_rup_check.replay',str(inp),str(p)],text=True)
 assert 'RUP_PASS' in out and ('additions='+str(v['additions'])+' ') in out
 print(stem,out.strip(),flush=True)
print('MATCH all 14 exact RUP certificates')
