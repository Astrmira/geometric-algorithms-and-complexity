from itertools import combinations,product
from fractions import Fraction as F
from random import Random
R=Random(4414)
n=0
for trial in range(180):
 X=sorted(set(R.randrange(-24,25) for _ in range(9)))
 b,c=(R.randrange(1,30) for _ in range(2))
 Y=(-c,0,b); sites=list(product(X,Y)); ind={x:i for i,x in enumerate(X)}
 def pays(s,u,t):
  dx,dy=u[0]-s[0],u[1]-s[1]
  return 2*(dx*(t[0]-s[0])+dy*(t[1]-s[1]))>dx*dx+dy*dy
 for s,u in combinations(sites,2):
  if s[0]>=u[0]:continue
  g=ind[s[0]]; j=ind[u[0]]
  if pays(s,u,(X[g+1],s[1])) and pays(u,s,(X[j-1],u[1])):
   assert j==g+1;n+=1
 for ix,sx in enumerate(X[:-1]):
  s=(sx,0);a=X[ix+1]-sx
  if a<=c:continue
  A=[(x,b) for x in X if a<=x-sx<F(a)+F(b*c,a)]
  for u in sites:
   if u==s:continue
   v=ind[u[0]]
   H=[(X[z],u[1]) for z in (v-1,v+1) if 0<=z<len(X)]
   V=[(u[0],Y[z]) for z in (Y.index(u[1])-1,Y.index(u[1])+1) if 0<=z<3]
   MH=[pays(u,s,t) for t in H]; MV=[pays(u,s,t) for t in V]
   nx=sum(pays(s,u,t) for t in A)
   if u[0]<sx and nx: assert not any(MH)
   if u[0]>sx and 0<nx<len(A): assert not any(MV)
   if nx==len(A) and any(MH): assert abs(v-ix)==1
print(n,'mutual horizontal payments across exactly adjacent columns; proper/full ownership assertions passed')
N=0
for d in (1,2,3,4):
 t=3;C=range(2**d)
 def apply(z,x):
  return sum((sum(((x>>c)&1)*((z>>(r-c+d-1))&1) for c in range(d))%2)<<r for r in range(t))
 for v in C[1:]:
  bins=[0]*(2**t)
  for z in range(2**(d+t-1)):bins[apply(z,v)]+=1
  assert len(set(bins))==1;N+=1
print(N,'exact uniform nonzero Toeplitz differences')

N=0
for _ in range(300):
 k=R.choice((2,3)); comps=range(3)
 vs=tuple(product(comps,range(2)))
 cid=lambda v:v[0]
 single={v:R.randint(1,20) for v in vs}
 pair={i:R.randint(1,30) for i in comps}
 def C(i,E):
  W=[v for v in vs if cid(v)==i and v not in E]
  return min(sum(single[v] for v in W),pair[i]) if len(W)==2 else sum(single[v] for v in W)
 pref=[tuple((R.randrange(1,20),R.randrange(5)) for _ in range(3)) for j in range(k)]
 suffix=[{v:(R.randrange(1,20),R.randrange(5)) for v in vs} for j in range(k)]
 baseline=sum(C(i,[]) for i in comps)
 best=10**5;packed=best
 for P in product(*pref):
  paths=[[v for v,(w,need) in S.items() if P[j][1]>=need] for j,S in enumerate(suffix)]
  for S in product(*paths):
   if len(set(S))<k:continue
   a=sum(w for w,l in P)+sum(suffix[j][v][0] for j,v in enumerate(S))+sum(C(i,S) for i in comps)
   best=min(a,best)
  for labels in product(comps,repeat=k):
   collide={i for i in comps if labels.count(i)>1}
   sep=[i for i in comps if labels.count(i)==1]
   Cj=[j for j in range(k) if labels[j] in collide]
   for pick in product(*[[v for v in paths[j] if cid(v)==labels[j]] for j in Cj]):
    if len(set(pick))<len(pick):continue
    delta=sum(suffix[j][v][0] for j,v in zip(Cj,pick))+sum(C(i,pick)-C(i,[]) for i in collide)
    for cols in product(range(k),repeat=3):
     if len({cols[i] for i in sep})<len(sep):continue
     ok=True;add=0
     for j,i in enumerate(labels):
      if i not in sep:continue
      sel=[suffix[j][v][0]+C(cid(v),[v])-C(cid(v),[]) for v in paths[j] if cid(v) not in collide and cols[cid(v)]==cols[i]]
      if not sel:ok=False;break
      add+=min(sel)
     if ok:packed=min(packed,sum(w for w,l in P)+baseline+delta+add)
 assert best==packed;N+=1
print(N,'exact collision/removal/color-price matching overlays versus full joint suffix enumeration')
