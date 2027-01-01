from pathlib import Path
from geometry import types,rank
from witness import parse,check_tree
import json,hashlib,sys
P=Path(__file__).resolve().parent

def classes():
 D={}
 for m,b,h in types():
  A=[rank(x,6)for x in h];S=(A[0],A[3]);q=min((tuple(sorted((s*x+t)%12 for x in A)),tuple(sorted((s*x+t)%12 for x in S)))for s in(-1,1)for t in range(12));D.setdefault(q,[]).append((m,b))
 return sorted(sorted(x)for x in D.values())
def native(path):
 A=Path(path).read_text().splitlines();z=A[0].split();return {'type':[int(z[1]),int(z[2])],'maximum_inner':int(z[4]),'tree':z[6],'states':int(z[8]),'legal_splits':int(z[10]),'pairs':int(z[12]),'peak':int(z[14]),'levels':[list(map(int,t.split()[1:]))for t in A[1:]]}
def check_actual(A):
 h=next(h for m,b,h in types()if [m,b]==A['type']);T=parse(A['tree']);D,G,X=check_tree(T,h,False);assert D['leaves']==A['maximum_inner'];return {'type':A['type'],'tree':A['tree'],'maximum_inner':A['maximum_inner'],'profile':D,'physical':G,'actual_coordinates_hex':X}
if __name__=='__main__':
 if '--make'not in sys.argv:
  M=json.loads((P/'manifest.json').read_text());
  for k,v in M['files'].items():
   b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256'],k
 T=[(1,2),(1,16),(1,4),(1,8),(2,6)];J={};V=[]
 for m,b in T:
  a=native(P/f'type-{m}-{b}-reference.txt');c=native(P/f'type-{m}-{b}-bitset.txt');assert all(a[k]==c[k]for k in ('type','maximum_inner','states','legal_splits','peak','levels'));D=check_actual(a);C=check_actual(c);assert D['physical']==C['physical']
  J[str((m,b))]={'reference':a,'bitset':c};V.append(D);print('type',m,b,'MATCH',D['maximum_inner'],D['physical'],flush=True)
 S={'dihedral_classes':classes(),'completed':J,'pending_representatives':[[2,10],[2,12],[2,18]]}
 if '--make'in sys.argv:(P/'summary.json').write_text(json.dumps(S,indent=2)+'\n');(P/'actual-stocks.json').write_text(json.dumps(V,indent=2)+'\n')
 else:assert json.loads(json.dumps(S))==json.loads((P/'summary.json').read_text())and json.loads(json.dumps(V))==json.loads((P/'actual-stocks.json').read_text())
 print('MATCH five exact type maxima and all actual stocks',flush=True)
