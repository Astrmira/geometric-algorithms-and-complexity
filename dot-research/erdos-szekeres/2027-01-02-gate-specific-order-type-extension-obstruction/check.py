from pathlib import Path
import hashlib,json,subprocess,tempfile,sys,importlib.util
from build import build
P=Path(__file__).resolve().parent
def sha(f):
 H=hashlib.sha256()
 with Path(f).open('rb')as r:
  while True:
   b=r.read(1<<20)
   if not b:break
   H.update(b)
 return H.hexdigest()
def actual():
 spec=importlib.util.spec_from_file_location('actual_helper',P/'actual-helper.py');a=importlib.util.module_from_spec(spec);spec.loader.exec_module(a);return a.actual()
if __name__=='__main__':
 M=json.loads((P/'manifest.json').read_text())
 for f,v in M['files'].items():assert (P/f).stat().st_size==v['bytes']and sha(P/f)==v['sha256'],f
 actual()
 with tempfile.TemporaryDirectory()as d:
  D=Path(d);b=D/'free27.cnf';f=D/'extension.cnf';exe=D/'rup'
  if '--existing' in sys.argv:
   b=Path('/tmp/es-block-sat/free27.cnf');f=P/'extension.cnf'
  else:
   build(27,b)
   subprocess.run([sys.executable,str(P/'build-extension.py'),str(b),str(b.with_suffix('.vars.json')),str(f)],check=True)
  assert sha(b)==M['base_sha256'] and sha(f)==M['aggregate_sha256']
  # Independently verify all original forced literals even if using existing exact formula.
  if '--existing' in sys.argv:
   f0=D/'extension-rebuilt.cnf';subprocess.run([sys.executable,str(P/'build-extension.py'),str(b),str(b.with_suffix('.vars.json')),str(f0)],check=True);assert sha(f0)==sha(f);f0.unlink()
  subprocess.run(['g++','-O3','-std=c++17',str(P/'rup-independent.cpp'),'-o',str(exe)],check=True)
  r=subprocess.run([str(exe),str(f),str(P/'extension.drup')],check=True,text=True,capture_output=True);assert r.stdout.strip()=='MATCH all 1044 RUP additions, final empty clause, 2461587 original clauses';print(r.stdout,end='')
 print('Actual order-type-preserving single-inner opposite-gate extension excluded (specific old32 stock).',flush=True)
