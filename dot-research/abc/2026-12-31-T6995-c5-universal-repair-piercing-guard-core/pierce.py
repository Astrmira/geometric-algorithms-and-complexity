"""Exact piercing certificates for minimal absent targets in physical three-space."""
from pathlib import Path
import itertools as I,json,collections
from fractions import Fraction as F
from core import dot,mask,kernel,det
D=Path(__file__).parent
C=I.combinations
def solve(A,b):
 z=det(A)
 if not z:return None
 c=[]
 for j in range(len(A)):
  c.append(F(det([[b[i]if k==j else x for k,x in enumerate(r)]for i,r in enumerate(A)]),z))
 assert all(sum(x*y for x,y in zip(r,c))==v for r,v in zip(A,b))
 return c
def run():
 O=[];T=collections.Counter()
 for x in json.load(open(D/'banks.json')):
  P=x['P'];n=len(P);N=(1<<(n+1))-1;M=(1<<n)-1;Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]]
  cells=[];faces=[set()for _ in range(5)];ray=[0]*(1<<n)
  for I0 in C(range(n+1),4):
   w=kernel([Y[i]for i in I0]);assert any(w);z=[dot(w,p)for p in Y];a=mask(i for i,v in enumerate(z)if v>0);b=mask(i for i,v in enumerate(z)if v<0)
   if I0[-1]<n and (not a or not b):
    cells.append(I0)
    for k in range(1,5):faces[k].update(C(I0,k))
   for u,v in ((a,b),(b,a)):
    if u>>n:continue
    s=M&~(u|v);j=s
    while True:
     ray[u|j]|=u|v
     if not j:break
     j=(j-1)&s
  truth=[r==N for r in ray];stats=collections.Counter();records=[];hist=collections.Counter()
  for k in (2,3,4):
   for S in C(range(n),k):
    m=mask(S)
    if truth[m]or any(not truth[mask(q)]for j in range(k)for q in C(S,j)):continue
    assert all(I0 in faces[len(I0)]for q in range(1,k)for I0 in C(S,q))
    stats['minimal_absent']+=1
    U={i for i in range(n)if i not in S and truth[m|(1<<i)]};pierces=[]
    for E in sorted(faces[5-k]):
     if set(E)&set(S):continue
     A=[[P[i][j]for i in S]+[-P[i][j]for i in E]for j in range(3)]+[[1]*k+[0]*len(E),[0]*k+[1]*len(E)]
     w=solve(A,[0,0,0,1,1])
     if w is None or min(w)<=0:continue
     assert U<=set(E)
     delta=sum(t*dot(P[i],P[i])for t,i in zip(w[:k],S))-sum(t*dot(P[i],P[i])for t,i in zip(w[k:],E));assert delta>0
     assert all(sum(t*Y[i][j]for t,i in zip(w[:k],S))-sum(t*Y[i][j]for t,i in zip(w[k:],E))-delta*Y[-1][j]==0 for j in range(5))
     pierces.append(dict(face=E,weights=list(map(str,w)),pole_weight=str(delta),Delaunay_cell=next(f for f in cells if set(E)<=set(f))))
    assert pierces
    v=set.intersection(*(set(z['face'])for z in pierces));assert U<=v
    hist[k,len(U)]+=1;stats['piercing_certificates']+=len(pierces);stats['repair_intersection_equal']+=v==U
    records.append(dict(target=S,repairs=sorted(U),piercing=pierces,intersection=sorted(v)))
  print(x['name'],dict(stats),'hist',sorted(hist.items()),flush=True);T.update(stats)
  O.append(dict(name=x['name'],actual_delaunay_tetrahedra=cells,controls=records,stats=dict(stats),hist=[[list(k),v]for k,v in sorted(hist.items())]))
 print('TOTAL',dict(T),flush=True)
 (D/'pierce-replay.json').write_text(json.dumps(dict(controls=O,total=dict(T)),indent=2,sort_keys=True))
if __name__=='__main__':run()
