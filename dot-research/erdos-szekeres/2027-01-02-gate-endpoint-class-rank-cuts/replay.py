from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run,DEVNULL
import sys,hashlib,json
from pysat.formula import CNF
from pysat.solvers import Solver
P=Path(__file__).resolve().parent
M=json.loads((P/'manifest.json').read_text())
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes'] and hashlib.sha256(b).hexdigest()==v['sha256']
D=json.loads((P/'metadata.json').read_text())
with TemporaryDirectory() as t:
 t=Path(t);r=t/'rup'
 run(['g++','-std=c++17','-O3',str(P/'rupcheck.cpp'),'-o',str(r)],check=True)
 for k,v in D.items():
  f=t/'case.cnf';run([sys.executable,str(P/'build.py'),k,str(f)],stdout=DEVNULL,check=True)
  assert hashlib.sha256(f.read_bytes()).hexdigest()==v['cnf_SHA256']
  c=CNF(from_file=str(f));assert c.nv==v['vars'] and len(c.clauses)==v['clauses']
  with Solver(name='cadical300',bootstrap_with=c.clauses,with_proof=True) as s:
   assert not s.solve()
   raw=('\n'.join(s.get_proof())+'\n').encode()
  # The solver's claim is not trusted; verify the regenerated proof independently.
  q=run([str(r),str(f)],input=raw,capture_output=True,check=True)
  h=hashlib.sha256(raw).hexdigest()
  print(k,q.stdout.decode().strip(),'bytes',len(raw),'sha256',h,'reference_exact',h==v['raw_SHA256'],flush=True)
  if h==v['raw_SHA256']:assert len(raw)==v['raw_bytes'] and q.stdout.decode().strip()==v['result']
print('MATCH: endpoint-class B≤24 and each first/last step class≤22.')
