"""Independent rational concentric tetra-pair supermodel countercontrol."""
from fractions import Fraction as F
from pathlib import Path
from shell import sphere,shell_catalogue,graph
from core import catalogue,mask
import itertools as I,json
D=Path(__file__).parent
def run():
 X=json.load(open(D/'tetra-control.json'));P=[tuple(x*F(X['radii'][i>=4])for x in sphere(*v))for i,v in enumerate(X['parameters'])]
 T,R=shell_catalogue(P,4);U=set(R['angular']);B=P[4:];G,a,c=graph(B);assert a==2
 M=[e for e in I.combinations(range(8),2)if e not in G];O=[];sets=[]
 for e in I.combinations(range(4),2):
  V=[j for j in range(8)if mask((*e,j+4))in U];sets.append([e,V])
  for f in M:
   assert any(j in V for j in f);O.append([e,f,next(j for j in f if j in V)])
 # Independent raw affine score-ray oracle without pole, including degenerate spherical layers.
 import core
 n=len(P);Y=[core.row([*p,F(1),core.dot(p,p)])for p in P];B={}
 for I0 in I.combinations(range(n),4):
  w=core.kernel([Y[j]for j in I0])
  if not any(w):continue
  z=[core.dot(w,y)for y in Y];a=mask(i for i,v in enumerate(z)if v>0);b=mask(i for i,v in enumerate(z)if v<0)
  for u,v in ((a,b),(b,a)):
   if u.bit_count()>3:continue
   for J in I.combinations([i for i in range(n)if not (u|v)>>i&1],3-u.bit_count()):
    m=u|mask(J);B[m]=B.get(m,0)|u|v
 assert {m for m,v in B.items()if v==(1<<n)-1}==U
 T2,_,_=catalogue(P);assert T==T2
 print('TETRA SUPER-MODEL COUNTERCONTROL',len(T),len(U),len(M),len(O),[len(v)for e,v in sets],flush=True)
 (D/'tetra-replay.json').write_text(json.dumps(dict(angular=sorted(U),ordinary=sorted(T),graph=sorted(G),nonedges=M,extensions=sets,covered_requests=O),indent=2,sort_keys=True))
if __name__=='__main__':run()
