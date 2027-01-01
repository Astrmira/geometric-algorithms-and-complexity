from pathlib import Path
from check import native,check_actual
import json,hashlib,sys,subprocess,tempfile
P=Path(__file__).resolve().parent
M=json.loads((P/'manifest.json').read_text());
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256'],k
S=json.loads((P/'summary.json').read_text());method='bitset'if '--bitset'in sys.argv else'reference'
T=[(1,2),(1,16),(1,4),(1,8),(2,6)]
if '--type'in sys.argv:i=sys.argv.index('--type');T=[tuple(map(int,sys.argv[i+1:i+3]))];assert str(T[0])in S['completed']
with tempfile.TemporaryDirectory(prefix='es-five-replay-')as d:
 d=Path(d);exe=d/'solve';subprocess.run(['g++','-O3','-std=c++17',str(P/f'solve-{method}.cpp'),'-o',str(exe)],check=True)
 for m,b in T:
  out=d/'out';log=d/'log';
  with out.open('w')as f,log.open('w')as g:subprocess.run([str(exe),str(m),str(b)],stdout=f,stderr=g,check=True)
  A=native(out);J=S['completed'][str((m,b))][method];assert all(A[k]==J[k]for k in ('maximum_inner','states','legal_splits','peak','levels'));D=check_actual(A);print('MATCH full',method,m,b,D['maximum_inner'],D['physical'],flush=True)
