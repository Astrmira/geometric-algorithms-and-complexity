from pathlib import Path
import hashlib,json,sys,subprocess,tempfile
from witness import parse,root_data,profile,physical_three,verify
P=Path(__file__).resolve().parent

def check_tree(lines):
 z=lines[0].split();assert z[1]=='012'and z[2]=='1'and z[3]=='MAX';trees=[parse(s.split()[3])for s in lines[1:]];D=root_data();K,H0,T=D[5],D[6],D[8];Q=[profile(tree,K[i],H0[i])for i,tree in enumerate(trees)];assert sum(q[0]for q in Q)==int(z[4])==26
 for cap,E in T:assert sum(Q[i][1][c]for i,c in E.items())<=cap
 X,C,depth=physical_three(trees,D);V=verify(X,True);assert V['convexity']==6 and V['points']==32;return [[hex(x),hex(y)]for x,y in X],V
if __name__=='__main__':
 M=json.loads((P/'manifest.json').read_text());
 for k,v in M['files'].items():
  b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256'],k
 D=json.loads((P/'actual-stock.json').read_text());X,V=check_tree((P/'results.txt').read_text().splitlines());assert X==D['actual_coordinates_hex'] and V==D['physical'];print('MATCH archived actual ternary 32-point stock',V,flush=True)
 if '--archive-only'in sys.argv:sys.exit(0)
 with tempfile.TemporaryDirectory(prefix='es-ternary-replay-')as d:
  d=Path(d);exe=d/'solve';subprocess.run(['g++','-O3','-std=c++17',str(P/'solve.cpp'),'-o',str(exe)],check=True);out=d/'result';log=d/'log'
  with out.open('w')as f,log.open('w')as g:subprocess.run([str(exe),'0','1','2','1'],stdout=f,stderr=g,check=True)
  A=out.read_text().splitlines();z=A[0].split();assert z[3:5]==['MAX','26']and z[z.index('memo')+1]=='13915';L=[s.split()for s in log.read_text().splitlines()if s.startswith('LOCAL ')];assert [(int(z[1]),int(z[3]),int(z[5]),int(z[7]))for z in L]==[(0,8426,19,37),(1,8426,19,37),(2,8426,19,37)]
  assert 'CONSTRAINTS 13 13 13 4' in log.read_text();X,V=check_tree(A);print('MATCH complete ternary optimum and recovered physical stock',V,flush=True)
