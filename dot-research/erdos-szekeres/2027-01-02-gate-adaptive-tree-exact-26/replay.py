from pathlib import Path
import subprocess,sys,tempfile,hashlib,json
from native_witness import parse,source_check,verify
from compact import points
from dp import B
P=Path(__file__).resolve().parent

def check_files():
 M=json.loads((P/'manifest.json').read_text())
 for k,v in M['files'].items():
  b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256'],k
 return M

def splits(path):
 return [list(map(int,t.split()[1:6]))+[int(t.split()[7])]for t in Path(path).read_text().splitlines()if t.startswith('SPLIT 54 ')]
if __name__=='__main__':
 M=check_files();S=json.loads((P/'summary.json').read_text());source_check()
 _,_,m,_,labels,T=parse(P/'adaptive-tree.txt');D=json.loads((P/'actual-stock.json').read_text());X=[tuple(int(z,16)for z in p)for p in D['coordinates_hex']]
 assert X==points(T,m,D['base'])and verify(T,m,X)==D['physical']
 if '--archive-only'in sys.argv:
  print('MATCH archived compact actual stock and all hashes');sys.exit(0)
 mode='fixed'if '--fixed'in sys.argv else 'adaptive'
 J=S[mode]
 with tempfile.TemporaryDirectory(prefix='es-adaptive-replay-')as d:
  d=Path(d);exe=d/'arc';subprocess.run(['g++','-O3','-std=c++17',str(P/'arc.cpp'),'-o',str(exe)],check=True)
  assert list(map(int,subprocess.check_output([str(exe),'inputs']).split()))==B
  out=d/'tree';log=d/'log'
  with out.open('w')as a,log.open('w')as b:subprocess.run([str(exe)]+(['fixed']if mode=='fixed'else[]),stdout=a,stderr=b,check=True)
  n,k,m,c,L,T=parse(out);assert (n,k,c)==(J['maximum'],J['root_profiles'],J['clusters']);assert splits(log)==J['root_splits']
  assert verify(T,m,points(T,m,1<<25))['chi']==6 # large exact depth-based positive control
  print('MATCH',mode,n,k,c,'root splits',splits(log),flush=True)
