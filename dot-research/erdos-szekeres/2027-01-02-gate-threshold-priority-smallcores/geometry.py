from itertools import combinations,combinations_with_replacement
from fractions import Fraction as F
N=54;W=[z for z in combinations_with_replacement(range(5),4)if all(1<=3+z[i]-i-1 and 3+z[i]-i<=5 for i in range(4))]
def path(z):
 x,y=0,3;A=[(x,y)]
 for v in z:
  while y<3+v:y+=1;A.append((x,y))
  x+=1;A.append((x,y))
 while y<7:y+=1;A.append((x,y))
 return A
V=list(map(path,W));features=[(s,r)for s in range(1,8)for r in range(min(A[s][0]for A in V)+1,max(A[s][0]for A in V)+1)]
bits=[sum(1<<f for f,(s,r)in enumerate(features)if A[s][0]>=r)for A in V]
assert len(features)==10 and len(set(bits))==54
def circ(r):return F(1-r*r,1+r*r),F(2*r,1+r*r)
M=9000;par=lambda s,r=F(0):F(10*s+r,M)
a1=par(4,F(-5));a2=par(6,F(-5));b1=par(4,F(-5))+F(1,100*M);b2=par(6,F(-5))+F(1,100*M)
H=[circ(F(9,10)),tuple(-v for v in circ(a1)),tuple(-v for v in circ(a2)),circ(F(-95,100)),circ(b1),circ(b2)]
O=[54+i for i in sorted(range(6),key=lambda i:H[i][0])]
OL=[u for u in O if H[u-54][0]<0];OR=[u for u in O if H[u-54][0]>0]
def sign(x):assert x;return 1 if x>0 else -1
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def orient(a,b,c):return sign(cross((b[0]-a[0],b[1]-a[1]),(c[0]-a[0],c[1]-a[1])))
def gate(f):
 t=3+features[f][0];return max(0,min(2,(t-5)//2)),max(3,min(5,(t+1)//2))
def bit(u,f):return bits[u]>>f&1
def vary(A):
 return [i for i in range(10)if len({bit(u,i)for u in A})>1]
def topo(E):
 R=set(range(10));Q=[]
 while R:
  x=next((i for i in sorted(R)if all(a not in R or b!=i for a,b in E)),None)
  if x is None:return None
  R.remove(x);Q.append(x)
 return Q
def choice(E,f,A):return set(E)|{(f,g)for g in A if g!=f}
def ordermodel(order):
 rank={f:i for i,f in enumerate(order)}
 J=sorted(range(54),key=lambda u:tuple(bit(u,f)for f in order));pos={u:i for i,u in enumerate(OL+J+OR)}
 def cf(a,b):return min(vary([a,b]),key=lambda f:rank[f])
 def sg(i,j,k):
  a,b,c=sorted((i,j,k));parity=(-1)**sum((i,j,k)[x]>(i,j,k)[y]for x,y in ((0,1),(0,2),(1,2)))
  if c<54:
   u,v,w=sorted((a,b,c),key=lambda x:pos[x]);s=sign(cf(v,w)-cf(u,v));q=(u,v,w);s*=(-1)**sum(q[x]>q[y]for x,y in((0,1),(0,2),(1,2)))
  elif b<54:
   f=cf(a,b);lo,hi=gate(f);s=(bit(b,f)-bit(a,f))*(-1 if lo<c-54<=hi else 1)
  elif a<54:s=orient(H[b-54],H[c-54],(0,0))
  else:s=orient(H[a-54],H[b-54],H[c-54])
  return s*parity
 return pos,sg
def hull(W,pos,sg):
 W=sorted(W,key=lambda u:pos[u])
 def chain(W):
  A=[]
  for u in W:
   while len(A)>=2 and sg(A[-2],A[-1],u)<0:A.pop()
   A.append(u)
  return A
 return chain(W)[:-1]+chain(W[::-1])[:-1]
# independent robust clause verifier: enumerate ALL feasible highest features,
# checking support sign for every linear extension of the given required DAG.
def verify(w,E):
 E=set(map(tuple,E));order=topo(E);assert order is not None
 pos,sg=ordermodel(order);Q=hull(w,pos,sg);assert len(Q)==len(w)==7 and len(set(w))==7
 for a,b in zip(Q,Q[1:]+Q[:1]):
  for c in Q:
   if c in(a,b):continue
   assert sg(a,b,c)>0;A=[x for x in (a,b,c)if x<54]
   if len(A)<2:continue
   if len(A)==2:
    u,v=A;h=next(x for x in(a,b,c)if x>=54)-54;T=vary(A);s=sg(u,v,h+54)
    for f in T:
     if topo(choice(E,f,T))is None:continue
     lo,hi=gate(f);q=(bit(v,f)-bit(u,f))*(-1 if lo<h<=hi else 1)
     assert q==s,(w,E,a,b,c,f)
   else:
    T=vary(A)
    for f in T:
     R=choice(E,f,T)
     if topo(R)is None:continue
     U=[u for u in A if bit(u,f)==0];V0=[u for u in A if bit(u,f)==1]
     if len(U)==2:x,y=U;z=V0[0]
     else:x,y=V0;z=U[0]
     s=sg(x,y,z);J=vary([x,y])
     for g in J:
      if topo(choice(R,g,J))is None:continue
      q=(bit(y,g)-bit(x,g))*(bit(z,f)-bit(x,f))*sign(f-g)
      assert q==s,(w,E,a,b,c,f,g)
 return True
# Priority-only CNF for any fixed live core.
OV={p:i+1 for i,p in enumerate(combinations(range(10),2))}
def gt(f,g):return OV[min(f,g),max(f,g)]*(1 if f<g else -1)
def base(canonical):
 C=[]
 for f,g,h in combinations(range(10),3):
  C.append([-gt(f,g),-gt(g,h),-gt(h,f)]);C.append([-gt(f,h),-gt(h,g),-gt(g,f)])
 n=45
 if canonical:
  Comm={(0,1),(1,2),(2,3),(4,5),(5,6),(7,8),(8,9)}
  for f,g in sorted(Comm):
   Z=[]
   for h in range(10):
    if h in(f,g)or tuple(sorted((f,h)))in Comm:continue
    n+=1;z=n;Z.append(z);a=gt(g,h);b=gt(h,f);C.extend(([-z,a],[-z,b],[-a,-b,z]))
   C.append([-gt(g,f)]+Z)
 return n,C
def clauses(K,R,canonical):
 n,C=base(canonical);K=set(K)
 for r in R:
  assert all(i in K for i in r['w']if i<54);verify(r['w'],r['required'])
  C.append([-gt(a,b)for a,b in r['required']])
 return n,C
