"""Literal full physical finite clones attaining the generic arrangement minima."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import catalogue,row,dot,kernel,mask
from circuits import verify
from leading import chiro,trace_from_chiro,actual_at
import json,random,numpy as np
from scipy.optimize import linprog
D=Path(__file__).parent
P0=json.load(open(D/'points.json'));L=max(abs(x)for p in P0 for x in p);P=[[F(x,L)for x in p]for p in P0]
Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]]
W=json.load(open(D/'weak.json'))
def choose(p):
 # boundary gradient normals in normalized physical coordinates, not raw integer units.
 # Each unscaled score kernel must be formed from exact rational rows (positive row scalings do not matter).
 G=[]
 for J in C([i for i in range(len(P)+1)if i!=p],3):
  w=kernel([Y[i]for i in (p,)+J]);g=[F(w[j])+2*w[4]*P[p][j]for j in range(3)]
  assert any(g);q=max(map(abs,g));G.append([x/q for x in g])
 d=[F(x)for x in W[p]['best_direction']];q=max(map(abs,d));d=[x/q for x in d]
 # Direction signs transform trivially under uniform coordinate scaling; exact raw gradients
 # are positive scaled normalized gradients. Try a simpler numeric interior witness and verify.
 signs=[(dot(d,g)>0)-(dot(d,g)<0)for g in G];M=[[-s*float(x)for x in g]+[1.]for s,g in zip(signs,G)if s]
 R=linprog([0,0,0,-1],A_ub=np.array(M),b_ub=np.zeros(len(M)),bounds=[(-1,1)]*3+[(None,None)],method='highs')
 if R.success:
  z=[F(str(x))for x in R.x[:3]]
  if all(not s or s*dot(z,g)>0 for s,g in zip(signs,G)):d=z
 # Avoid every remaining zero of any actual mixed leading determinant without changing
 # the already specified nonzero signs.
 rng=random.Random(831+p);zero=[g for g in G if dot(d,g)==0]
 if zero:
  for i in range(1000):
   v=[F(rng.randrange(-100,101),100)for _ in range(3)]
   if all(dot(v,g)for g in zero):break
  else:raise AssertionError
  e=F(1)
  for g in G:
   a=dot(d,g);b=dot(v,g)
   if a and b:e=min(e,abs(a)/(2*abs(b)))
  d=[x+e*y for x,y in zip(d,v)]
 assert all(dot(d,g) for g in G)and all(not s or s*dot(d,g)>0 for s,g in zip(signs,G))
 m=max(map(abs,d));return [x/m for x in d]
def one(p):
 d=choose(p);S,L=chiro(P,{p:d});assert S is not None
 T=trace_from_chiro(15,S);H=[I for I in C(range(15),5)if all(mask(J)not in T for J in C(I,3))]
 assert len(H)==W[p]['min_safe_fives']
 for k in range(3,100):
  eps=F(1,10**k);Q,Y,Z=actual_at(P,{p:d},L,eps)
  if Z==S:break
 else:raise AssertionError
 G,nc=verify(Y,lastplus=False);T0,raw,W0=catalogue(Q);assert T==T0==set(G)
 return dict(clone=p,direction=list(map(str,d)),epsilon=str(eps),leading_minors=len(S),actual_triples=len(T),actual_safe_fives=len(H),circuits=nc,raw_scores=raw,P=[[str(x)for x in q]for q in Q],safe_masks=[mask(I)for I in H],triple_masks=sorted(T))
if __name__=='__main__':
 O=[]
 for p in (9,10):
  z=one(p);O.append(z);print(p,z['epsilon'],z['actual_triples'],z['actual_safe_fives'],z['circuits'],flush=True)
 (D/'champion.json').write_text(json.dumps(O,indent=2,sort_keys=True))
