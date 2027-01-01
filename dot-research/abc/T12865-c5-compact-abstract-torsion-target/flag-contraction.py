import itertools as it,collections as co,random,json
T=[(1,2,3),(1,2,4),(1,3,5),(1,4,6),(1,5,6),(2,3,6),(2,4,5),(2,5,6),(3,4,5),(3,4,6)]
E=sorted({e for t in T for e in it.combinations(t,2)})
V=[frozenset((i,)) for i in range(1,7)]+list(map(frozenset,E))+list(map(frozenset,T))
F0={tuple(sorted((i,j,k))) for i,j,k in it.combinations(range(len(V)),3) if V[i]<V[j]<V[k]}
assert len(F0)==60
def edges(F):return {e for f in F for e in it.combinations(f,2)}
def flagsafe(F,u,v,A):
 # no induced C4 using edge uv
 X=A[u]-A[v]-{v};Y=A[v]-A[u]-{u}
 return not any(x in A[y] for x in X for y in Y)
rng=random.Random(20270101);best=None
for rep in range(200):
 F=set(F0);ops=[]
 while 1:
  ed=edges(F);A=co.defaultdict(set)
  for u,v in ed:A[u].add(v);A[v].add(u)
  cand=[(u,v) for u,v in sorted(ed) if flagsafe(F,u,v,A)]
  if not cand:break
  u,v=rng.choice(cand);F={tuple(sorted({u if i==v else i for i in f})) for f in F if len({u if i==v else i for i in f})==3};ops.append((u,v))
 n=len(set(i for f in F for i in f))
 if best is None or n<best[0]:best=(n,F,ops);print('best',n,'rep',rep,flush=True)
 if n==11:break
n,F,ops=best;L=sorted(set(i for f in F for i in f));mp={a:i for i,a in enumerate(L)};F=sorted(tuple(mp[i] for i in t) for t in F);ed=edges(F)
assert len(F)==2*(n-1)
assert all(v==2 for v in co.Counter(e for f in F for e in it.combinations(f,2)).values())
assert n-len(ed)+len(F)==1
G=[I for I in it.combinations(range(n),3) if all(e in ed for e in it.combinations(I,2))]
assert G==F and not any(all(e in ed for e in it.combinations(I,2)) for I in it.combinations(range(n),4))
H=[e for e in it.combinations(range(n),2) if e not in ed]
import sympy as sp
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
E=sorted(ed);M=sp.zeros(len(E),len(F))
for j,t in enumerate(F):
 for i in range(3):M[E.index(t[:i]+t[i+1:]),j]=(-1)**i
D=smith_normal_form(M.T,domain=ZZ);di=[abs(int(D[i,i])) for i in range(len(F)) if D[i,i]]
assert max(di)==2
print(json.dumps({'vertices':n,'contractions':ops,'faces':F,'edges':len(ed),'complement_edges':H,'smith_H2':di},sort_keys=True))
