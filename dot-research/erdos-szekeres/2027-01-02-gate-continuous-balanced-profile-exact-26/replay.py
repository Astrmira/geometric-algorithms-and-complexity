from pathlib import Path
from witness import parse,check_tree
import json,subprocess,tempfile,hashlib,sys
P=Path(__file__).resolve().parent

def hashes():
 D=json.loads((P/'manifest.json').read_text());
 for k,v in D['files'].items():
  b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256'],k
 return json.loads((P/'summary.json').read_text())
def read_native(t):
 A=t.splitlines();z=A[0].split();assert z[:3]==['DEPTH','24','MAX']and z[4:7]==['states','1','stock'];q={'maximum_inner':int(z[3]),'tree':z[7],'canonical_states':int(z[9]),'legal_splits':int(z[11]),'merges':int(z[13]),'max_local_frontier':int(z[15]),'levels':[]}
 for s in A[1:]:a,b,c=s.split();assert a=='HEIGHT'and int(b)==len(q['levels']);q['levels'].append(int(c))
 return q
if __name__=='__main__':
 S=hashes();h=(8,1,5,11,2,6);D=json.loads((P/'actual-stock.json').read_text());A,G,X=check_tree(parse(D['tree']),h,True);assert A==D['profile']and G==D['physical']and X==D['actual_integer_coordinates_hex'];print('MATCH true maximizing archive',A['leaves'],A['depth'],G,flush=True)
 if '--archive-only'in sys.argv:sys.exit(0)
 bitset='--bitset'in sys.argv;src='solve-bitset.cpp'if bitset else 'solve.cpp'
 with tempfile.TemporaryDirectory(prefix='es-balanced-replay-')as d:
  d=Path(d);exe=d/'solve';subprocess.run(['g++','-O3','-std=c++17',str(P/src),'-o',str(exe)],check=True)
  out=d/'res';log=d/'log';
  with out.open('w')as f,log.open('w')as g:subprocess.run([str(exe),'24'],stdout=f,stderr=g,check=True)
  Q=read_native(out.read_text());assert all(Q[k]==S[k]for k in ('maximum_inner','canonical_states','legal_splits','max_local_frontier','levels'))
  if not bitset:assert Q['merges']==S['attempted_guarded_pairs']
  R=[]
  for row in log.read_text().splitlines():
   if row.startswith('ROOT GAP '):z=row.split();R.append([int(z[2]),int(z[4]),int(z[5]),int(z[7]),int(z[9])])
  if bitset:assert [z[:3]+z[4:]for z in R]==[z[:3]+z[4:]for z in S['root_gaps']]
  else:assert R==S['root_gaps']
  A,G,X=check_tree(parse(Q['tree']),h,True);assert A['leaves']==26 and G['convexity']==6
  print('MATCH complete native',src,Q,R,'actual',G,flush=True)
