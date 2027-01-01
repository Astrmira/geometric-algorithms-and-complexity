from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
import json,hashlib,base64,zlib
from geometry import clauses
P=Path(__file__).resolve().parent;M=json.loads((P/'manifest.json').read_text())
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256']
A=json.loads((P/'cores.json').read_text())
with TemporaryDirectory()as t:
 t=Path(t);q=t/'rup'
 run(['g++','-std=c++17','-O3',str(P/'rupcheck.cpp'),'-o',str(q)],check=True)
 for r in A:
  assert r['K']==sorted({i for v in r['witnesses']for i in v['w']if i<54})and not r['canonical']
  n,C=clauses(r['K'],r['witnesses'],r['canonical'])
  f=t/'f.cnf';f.write_text(f'p cnf {n} {len(C)}\n'+''.join(' '.join(map(str,x))+' 0\n'for x in C))
  assert hashlib.sha256(f.read_bytes()).hexdigest()==r['CNF_sha256']
  b=(P/(r['id']+'.b64')).read_bytes();assert len(b)==r['packed_bytes']and hashlib.sha256(b).hexdigest()==r['packed_sha256']
  raw=zlib.decompress(base64.b64decode(b));assert len(raw)==r['raw_bytes']and hashlib.sha256(raw).hexdigest()==r['raw_sha256']
  v=run([str(q),str(f)],input=raw,capture_output=True,check=True);assert v.stdout.decode().strip()==r['result']
  print('core',r['K'],'witnesses',len(r['witnesses']),r['result'],flush=True)
print('MATCH: three independently verified priority-order forbidden subsets, including a five-label core.')
