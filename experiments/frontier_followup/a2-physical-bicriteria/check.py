from itertools import permutations,combinations
from fractions import Fraction
def powerset_sum(z):
 a={0}
 for v in z:a|={v+s for s in a}
 return a
def verify(z):
 n=2*len(z);Ccap=5*n-3
 sites=[(i,4*n*y) for y in (-1,0,1) for i in range(n)]
 ds=lambda a,b:(sites[a][0]-sites[b][0])**2+(sites[a][1]-sites[b][1])**2
 req=tuple((a,b) for a in range(3*n) for b in range(3*n) if a!=b)
 allM=(1<<len(req))-1
 axis=[]
 for a in range(3*n):
  for d in (1,-1,n,-n):
   b=a+d
   if 0<=b<3*n and (d in (n,-n) or a//n==b//n):axis.append((a,b))
 P={}
 for a,b in combinations(range(3*n),2):
  pays=lambda q:(q[0]==a and ds(b,q[1])<ds(a,q[1])) or(q[0]==b and ds(a,q[1])<ds(b,q[1]))
  m=[q for q in axis if pays(q)]
  assert len(m)<=2
  for u,v in m:
   if u//n==v//n:assert a//n==b//n
   else:assert b//n-a//n==1
  if a//n==b//n and len(m)==2:assert b==a+1
  if b//n-a//n==1:assert len(m)==2
  if b//n-a//n==2:assert not m
  P[a,b]=sum(1<<j for j,q in enumerate(req) if pays(q))
 common={(r*n+i,r*n+i+1) for r in range(3) for i in range(n-1)}|{(i,n+i) for i in range(n)}
 use=set()
 for f in permutations(range(n)):
  G=common|{(n+j,2*n+f[j]) for j in range(n)}
  assert len(G)==Ccap
  m=0
  for e in G:m|=P[e]
  assert m==allM
  if any(j//2!=f[j]//2 for j in range(n)):continue
  X=tuple(i for i in range(n//2) if f[2*i]!=2*i)
  s=sum(z[i] for i in X);p=sum(z[i] for i in range(n//2) if i not in X)
  assert p+s==sum(z)
  use.add((p,s))
 for T in range(sum(z)+1):
  assert any(p<=sum(z)-T and v<=T for p,v in use)==(T in powerset_sum(z))
 return len(P),len(list(permutations(range(n)))),sum(z)+1
A=[verify(z) for z in ((3,), (3,5), (4,9,11), (2,2,3))]
print(tuple(map(sum,zip(*A))),'exact physical edge classes, assignment cover replays, and budget/subset checks')
