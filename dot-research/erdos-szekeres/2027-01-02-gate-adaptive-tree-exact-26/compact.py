from pathlib import Path
from math import lcm
from native_witness import parse,verify,source_check
from dp import ray,H
import sys,json
P=Path(__file__).resolve().parent
# A second exact integer realization with shared exponents at equal depth.
# Since unrelated nodes cancel in any pair's leading LCA calculation, this
# witness can be much smaller than the generic distinct-exponent construction.
def points(T,m,B):
 A=[]
 def walk(T,d):
  s,f,L,R=T
  if f is not None:A.append((d,f,R[0]));walk(L,d+1);walk(R,d+1)
 walk(T,0);d=max(x[0]for x in A)
 U=[tuple(map(int,r))for r in ray[:10]]
 D=lcm(*(x.denominator for p in H for x in p));H0=[tuple(int(D*x)for x in p)for p in H]
 Q=[tuple(sum(B**(d-i)*U[f][k]for i,f,r in A if r>>j&1)for k in range(2))for j in range(54)if m>>j&1]
 C=max(abs(x)for p in H0+U for x in p);M=max(abs(x)for p in Q for x in p)
 R0=100*(C+M)**2
 return[(x*R0,y*R0)for x,y in H0]+Q
if __name__=='__main__':
 source_check();_,_,m,_,L,T=parse(P/'adaptive-tree.txt')
 if '--make'in sys.argv:
  for k in range(4,31):
   B=1<<k;X=points(T,m,B)
   try:V=verify(T,m,X)
   except AssertionError:continue
   D={'base':B,'coordinates_hex':[[hex(x),hex(y)]for x,y in X],'labels':L,'physical':V,'max_coordinate_bits':max(abs(x).bit_length()for a in X for x in a)}
   (P/'actual-stock.json').write_text(json.dumps(D,indent=2)+'\n');print('MATCH',B,D['max_coordinate_bits'],V,flush=True);break
  else:raise RuntimeError('no compact witness')
 else:
  D=json.loads((P/'actual-stock.json').read_text());X=[tuple(int(z,16)for z in p)for p in D['coordinates_hex']];assert X==points(T,m,D['base']);assert D['labels']==L and D['max_coordinate_bits']==max(abs(x).bit_length()for a in X for x in a)
  assert verify(T,m,X)==D['physical'];print('MATCH compact actual integer stock',D['base'],D['max_coordinate_bits'],D['physical'])
