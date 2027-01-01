import json,itertools,math
from fractions import Fraction as F
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(t,a):return tuple(t*x for x in a)
def norm2(a):return dot(a,a)
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def curved():
 U=(F(1),F(0));X=[circle(F(i,j)) for i in range(-5,6) for j in range(1,5)]
 X=list(dict.fromkeys(X));n=0;coeffsharp=0;closures=0;topchecks=0
 for d,s in [(F(0),F(1,7)),(F(1,5),F(1,7)),(F(2,5),F(1,3)),(F(1,7),F(2,7))]:
  a=1-d-s;b=1+d+s;m=max(F(0),d-s)**2;M=(d+s)**2
  for qu in (-1,1):
   v=mul(qu*d,U);q=add(U,v);D=[]
   for j,x in enumerate(X):
    r2=norm2(sub(U,x));e=mul((-1)**j*s,x);p=add(x,e)
    z=norm2(sub(q,p));cross=z-r2-norm2(sub(v,e))
    assert cross==(qu*d+(-1)**j*s)*r2
    assert a*r2+norm2(sub(v,e))<=z<=b*r2+norm2(sub(v,e))
    assert a*r2+m<=z<=b*r2+M
    if r2 and qu==(-1)**j:coeffsharp+=1
    D.append((z,j,r2))
    n+=1
   A=sorted(D)
   for k in range(1,len(D)+1):
    R2=sorted((r2,j) for z,j,r2 in D)[k-1][0]
    U2=(b*R2+M-m)/a
    assert all(r2<=U2 for z,j,r2 in A[:k]);topchecks+=k
    # Direct site interval candidate closure.
    T=sorted((b*r2+M,j) for z,j,r2 in D)[k-1]
    C={j for z,j,r2 in D if (a*r2+m,j)<=T}
    assert all(j in C for z,j,r2 in A[:k]);closures+=1
 return dict(circle_sites=len(X),distance_checks=n,coefficient_exact=coeffsharp,top_memberships=topchecks,interval_closures=closures)
def flat():
 # Projected squared radii can tie; IDs deliberately non-distance order.
 banks=[
  [(F(0),19),(F(1),4),(F(1),9),(F(4),2),(F(5),1),(F(9),8)],
  [(F(0),10),(F(1,4),2),(F(1,4),7),(F(1,2),5),(F(1),9)],
  [(F(1,9),8),(F(1,9),3),(F(4,9),1),(F(1),2),(F(16,9),6)],
 ]
 N=0;unions=0;adversaries=0;invariants=0;vary=0
 for D in banks:
  for d in [F(0),F(1,4),F(1),F(2)]:
   for S in [[F(0)]*len(D),[F(1,4)]*len(D),[F(1)]*len(D),[F(j%4,5) for j in range(len(D))]]:
    L=[(r+max(F(0),d-s)**2,i) for (r,i),s in zip(D,S)]
    U=[(r+(d+s)**2,i) for (r,i),s in zip(D,S)]
    # Exact flat endpoints realized by scalar normal values.
    for j,((r,i),s) in enumerate(zip(D,S)):
     lo=min(d,s);hi=-s
     assert r+(d-lo)**2==L[j][0] and r+(d-hi)**2==U[j][0]
    actual=[sorted([L[j] if z>>j&1 else U[j] for j in range(len(D))]) for z in range(1<<len(D))]
    N+=len(actual);vary+=int(len(set(S))>1)
    for k in range(1,len(D)+1):
     T=sorted(U)[k-1]
     C={i for z,i in L if (z,i)<=T}
     union={i for A in actual for z,i in A[:k]}
     assert C==union;unions+=1
     old={i for z,i in sorted(U)[:k]}
     for j,(z,i) in enumerate(L):
      if i in C-old:
       A=U[:];A[j]=L[j]
       Q={jj for zz,jj in sorted(A)[:k]}
       assert i in Q and Q!=old;adversaries+=1
     if len(C)==k:
      assert all({i for z,i in A[:k]}==C for A in actual);invariants+=1
 return dict(banks=len(banks),exact_extreme_assignments=N,union_checks=unions,single_read_adversaries=adversaries,stable_topk=invariants,heterogeneous_banks=vary)
def grid_counts():
 # delta=1,sigma=h=2^-m; strict flat candidate radius^2=4h at k=1.
 # Count exactly on the lattice, no floating square roots.
 R=[]
 for m in range(2,11):
  h=2**m;bound=4*h;lim=math.isqrt(bound-1)
  hist=[0]*bound;hist[0]=1
  for q in range(1,5):
   nxt=hist[:]
   for s in range(1,lim+1):
    s2=s*s
    for j in range(bound-s2):
     if hist[j]:nxt[j+s2]+=2*hist[j]
   hist=nxt;C=sum(hist)
   # Lower counts from the inscribed coordinate cube.
   side=math.isqrt((bound-1)//q)
   assert (2*side+1)**q<=C<=(2*lim+1)**q
   R.append(dict(q=q,mesh_exp=m,strict_candidates=C,hidden_reads_lower=C-1))
 return R
def code_value(z,s,b):
 M=2**b;w=2*s/M
 return min(M-1, int((z+s)//w))
def tie_free_code():
 # Hidden scalar residual model; fixed interval codes, all distances distinct.
 d=F(1);s=F(1,32);h=F(1,32);delta=4*d*s;M=(d+s)**2
 # All these true projected positions have r^2 <= delta/2.
 pts=[(h*x,h*y) for x in range(-8,9) for y in range(-8,9) if x*x+y*y<=64]
 rad=[norm2(p) for p in pts];assert all(r<=delta/2 for r in rad)
 checks=[];assert len(pts)==197
 for b in [1,2,4,8,12,16]:
  B=2**b;w=2*s/B
  f=lambda r,z:r+(d-z)**2
  # Pick an exact common score in the overlapping interior, not code boundaries.
  for tr in range(3,10000):
   T=M-delta/tr
   if not M-delta/2<T<M:continue
   bounds=[];ok=True
   for r in rad:
    lo=0;hi=B
    assert f(r,-s)>T>f(r,s)
    while hi-lo>1:
     j=(lo+hi)//2;z=-s+w*j;a=f(r,z)
     if a==T:ok=False;break
     if a>T:lo=j
     else:hi=j
    if not ok:break
    a=-s+w*lo;c=-s+w*hi
    if not f(r,a)>T>f(r,c):ok=False;break
    bounds.append((a,c,lo))
   if ok:break
  else:raise AssertionError('common T')
  alt=[];drops=[]
  for r,(a,c,i) in zip(rad,bounds):
   # choose strict interior same-code alternative with score < T
   z=(a+c)/2
   while f(r,z)>=T:z=(z+c)/2
   assert code_value(z,s,b)==i;alt.append(z);drops.append(T-f(r,z))
  gap=min(drops);assert gap>0
  Z=[];val=[];seen=set();iters=0
  for r,(a,c,i),z in zip(rad,bounds,alt):
   lo=a;hi=z
   while T-f(r,hi)>=gap/2 or f(r,hi) in seen:
    mid=(lo+hi)/2;v=f(r,mid)
    if v>=T:lo=mid
    else:hi=mid
    iters+=1
   sc=f(r,hi);assert T-gap/2<sc<T and sc not in seen
   assert code_value(hi,s,b)==i and hi<z and f(r,z)<=T-gap
   seen.add(sc);Z.append(hi);val.append(sc)
  assert len(set(val))==len(rad)
  ad=0
  for k in [1,3,19,50]:
   A=set(sorted(range(len(rad)),key=lambda i:val[i])[:k])
   for i in set(range(len(rad)))-A:
    # Change only one residual to a same-code value; becomes unique nearest.
    assert code_value(Z[i],s,b)==code_value(alt[i],s,b)
    assert f(rad[i],alt[i])<min(val)
    ad+=1
  checks.append(dict(bits=b,sites=len(rad),strict_scores=len(seen),adversaries=ad,bisections=iters))
 return checks
print(json.dumps({'curved':curved(),'flat':flat(),'grid':grid_counts(),'finite_codes':tie_free_code()},sort_keys=True))
