from fractions import Fraction as F
from itertools import combinations
E=list(combinations(range(5),2))
h={e:(2**j,4**j) for j,e in enumerate(E)}
x={e:tuple(int(i in e)for i in range(5))for e in E}
dot=lambda v,w:sum(a*b for a,b in zip(v,w))
plus=lambda v,w:tuple(a+b for a,b in zip(v,w))
sub=lambda v,w:tuple(a-b for a,b in zip(v,w))
known=[]
def test(t,a,b=(0,0)):
 S={e:dot(a,x[e])+dot(b,h[e]) for e in E}
 assert set(t)=={e for e,v in S.items() if v==max(S.values())}
 known.append(len(t))
for i in range(5):test([e for e in E if i in e],[int(j==i)for j in range(5)])
for e in E:test([e],x[e])
for a,b in combinations(E,2):
 common=set(a)&set(b)
 if common:test([a,b],[4 if j in common else (1 if j in set(a+b) else 0) for j in range(5)])
det=[]
for i,j,k,l in combinations(range(5),4):
 C={i,j,k,l};outside=(set(range(5))-C).pop()
 pairs=[((i,j),(k,l)),((i,k),(j,l)),((i,l),(j,k))]
 w=[plus(h[a],h[b]) for a,b in pairs];D=[sub(x[a],x[b]) for a,b in pairs]
 u,v=sub(w[1],w[0]),sub(w[2],w[0]);d=u[0]*v[1]-u[1]*v[0];assert d;det.append(d)
 assert all(dot(a,b)==4*(r==s) for r,a in enumerate(D) for s,b in enumerate(D))
 for j,P in enumerate(pairs):
  r,s=[i for i in range(3)if i!=j]
  q=sub(w[s],w[r]);g=(q[1],-q[0])
  if dot(g,sub(w[j],w[r]))<0:g=tuple(-z for z in g)
  assert dot(g,w[j])>dot(g,w[r])==dot(g,w[s])
  delta=[-dot(g,sub(h[a],h[b])) for a,b in pairs]
  u=[sum(F(t,4)*v[m] for t,v in zip(delta,D)) for m in range(5)]
  bound=max(abs(dot(u,x[e])+dot(g,h[e])) for e in E)
  u[outside]=-2*bound-1;test(P,u,g)
# Actual rational nonvertical lines, exactly the five prescribed fourfold centers.
P=[(0,0),(1,2),(2,11),(3,31),(4,79)]
lines={}
for i,j in E:
 a,b=P[i],P[j];m=F(b[1]-a[1],b[0]-a[0])
 lines[i,j]=(m,a[1]-m*a[0])
assert len({m for m,b in lines.values()})==10
L={}
for a,b in combinations(E,2):
 m,q=lines[a];n,r=lines[b]
 t=(r-q)/(m-n);p=(t,m*t+q)
 L.setdefault(p,set()).update((a,b))
assert sorted(map(len,L.values()))==[2]*15+[4]*5
assert all(L[p]=={e for e in E if i in e}for i,p in enumerate(P))
assert len(known)==60
print('actual 10 lines, 5 quadruple and 15 double sites')
print('opposing-pair height-area determinants',det)
print('all',len(known),'support witnesses verified exactly')
