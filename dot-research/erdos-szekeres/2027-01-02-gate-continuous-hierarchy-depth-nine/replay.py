from pathlib import Path
from geometry import types,root,physical,verify,comb,three_scan
import hashlib,json,subprocess,sys,tempfile
P=Path(__file__).resolve().parent

def files():
 D=json.loads((P/'manifest.json').read_text());
 for k,v in D['files'].items():
  b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256'],k
 return json.loads((P/'summary.json').read_text())
def physical_check():
 D=json.loads((P/'actual-comb.json').read_text());h=(8,1,5,11,2,6);T=comb(D['path']);X,_=physical(T,h);Y=[tuple(int(z,16)for z in a)for a in D['actual_stock']];assert X==Y and verify(X,True)==D['physical'];assert D['max_depth']==len(D['path'])==9
 print('MATCH actual 16-point depth9 comb',D['physical'],flush=True)
def norm(t):return [list(map(int,z.split()))for z in t.splitlines()if z and z[0].isdigit()]
def check_native(S,fn):
 with tempfile.TemporaryDirectory(prefix='es-depth-replay-')as d:
  exe=Path(d)/'scan';subprocess.run(['g++','-O3','-std=c++17',str(P/fn),'-o',str(exe)],check=True)
  t=subprocess.check_output([str(exe)],text=True);assert norm(t)==S['levels'];assert sum(x[1]for x in norm(t))==S['states']
  if fn.startswith('all'):
   A=[z.split()for z in t.splitlines()if z.startswith('ROOT ')]
   assert [[int(z[1]),int(z[2]),int(z[8])]for z in A]==S['root_new_counts']
   assert len(A)==S['roots'];line=next(z.split()for z in t.splitlines()if z.startswith('ROOTS '));assert int(line[1])==S['roots']and int(line[4])==S['states']and int(line[6])==S['max_depth']
  else:
   line=next(z.split()for z in t.splitlines()if z.startswith('STATE COUNT'));assert int(line[2])==S['states']and int(line[4])==S['max_depth']
 print('MATCH',fn,S['states'],'depth',S['max_depth'],flush=True)
if __name__=='__main__':
 S=files();physical_check();T=list(types());assert len(T)==26;assert [[m,b]for m,b,h in T]==[x[:2]for x in S['all_hull']['root_new_counts']]
 if '--archive-only'in sys.argv:sys.exit(0)
 N,h,e,t,w=three_scan();assert N==S['three_sector']['states'] and [[i,h[i],e[i],t[i]]for i in range(len(h))if h[i]]==S['three_sector']['levels'];assert list(map(list,w))==json.loads((P/'actual-comb.json').read_text())['path'];print('MATCH independent Python three-sector graph',N,flush=True)
 check_native(S['three_sector'],'three-sector-scan.cpp')
 if '--three-only'not in sys.argv:check_native(S['all_hull'],'all-hull-scan.cpp')
