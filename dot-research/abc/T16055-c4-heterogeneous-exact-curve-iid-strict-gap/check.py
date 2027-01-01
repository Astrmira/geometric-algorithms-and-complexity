from fractions import Fraction as F
from itertools import product
from math import ceil,floor,prod
import random,json
def construct(d,C,k,r):
 t=d-1;n=k//2;A=C*k**t;N=n**t
 V=[];motifs=0;gapcontrols=0
 for j in range(t):
  T=F(r*n**j);w=T/(A+1)
  x=[u*T+a for u in range(n)for a in (F(0),w)]
  while len(x)<k:x.append(x[-1]+w)
  g=[b-a for a,b in zip(x,x[1:])];assert min(g)>0 and max(g)/min(g)<=A
  V.append([(x[2*u],x[2*u+1])for u in range(n)])
  motifs+=1;gapcontrols+=len(g)
 delta=1-sum(v[0][1]-v[0][0]for v in V)
 assert delta>0
 B=ceil(F(N*r+r*r,1)/(A*delta));assert B>=r
 P=[B//r+(j<B%r)for j in range(r)]
 lo=[1+r*ceil(((p+1)*delta-1)/r)for p in P]
 hi=[1+r*floor(((p*A+1)*delta-1)/r)for p in P]
 assert all(a<=b for a,b in zip(lo,hi));assert sum(lo)<=N*r<=sum(hi)
 D=list(lo);x=(N*r-sum(D))//r
 for j in range(r):
  z=min(x,(hi[j]-lo[j])//r);D[j]+=r*z;x-=z
 assert x==0 and sum(D)==N*r and all(v%r==1 for v in D)
 y=[0]
 for v in D:y.append(y[-1]+v)
 assert y[-1]==N*r and all(a%r==j%r for j,a in enumerate(y))
 L=(k-1)//(r+B);assert L>0
 X=[F(0)];I=[]
 for c in range(L):
  for j in range(r):
   assert X[-1]==c*N*r+y[j]
   I.append(len(X)-1);X.append(X[-1]+delta)
   gap=(D[j]-delta)/P[j];assert delta<=gap<=A*delta
   for h in range(P[j]):X.append(X[-1]+gap)
 assert len(X)==L*(r+B)+1<=k
 Xlast=len(X)
 while len(X)<k:X.append(X[-1]+delta)
 g=[b-a for a,b in zip(X,X[1:])];assert min(g)==delta and max(g)/min(g)<=A
 Last=[(X[i],X[i+1])for i in I];assert len(Last)==L*r and all(b-a==delta for a,b in Last)
 assert Last==[(F(c*N*r+z),F(c*N*r+z)+delta)for c in range(L)for z in y[:-1]]
 V.append(Last);motifs+=1;gapcontrols+=len(g)
 expected=L*r*N
 # Exact finite stock upper from occupied-slice theorem.
 S=F(k,2)**t;assert expected<=A*(k-1)/(1+(A-1)/S)
 # Actual lower sums via direct enumeration for manageable N, otherwise sample.
 rng=random.Random(440641+d+k+r)
 if N*len(Last)<=150000:
  tuples=list(product(range(n),repeat=t))
 else:
  tuples=sorted(set(tuple(rng.randrange(n)for j in range(t))for _ in range(min(N,300))))
 H=[]
 for U in tuples:
  l=sum(V[j][u][0]for j,u in enumerate(U));h=sum(V[j][u][1]for j,u in enumerate(U))
  assert l==r*sum(n**j*u for j,u in enumerate(U)) and h-l==1-delta
  H.append((l,h))
 E=sorted((a+c,b+e)for a,b in H for c,e in Last)
 assert len(E)==len(H)*len(Last) and all(b-a==1 for a,b in E)
 assert all(E[i][1]<=E[i+1][0]for i in range(len(E)-1))
 return dict(d=d,C=str(C),k=k,r=r,n=n,B_r=B,L=L,physical_pack=expected,strict_budget=True,real_checked_windows=len(E),motifs=motifs,gap_controls=gapcontrols,largest_width=str(delta),split_counts=P,last_padding=k-Xlast,density=str(F(expected,k**d)))

def debt_controls():
 rng=random.Random(629109)
 stocks=0;windows=0;pack_total=0;one_slices=0;two_slices=0;assertions=0;large=0
 for d in range(2,5):
  for k in range(3,8):
   for repeat in range(50):
    m=k-1;A=F(rng.randrange(4,90),rng.randrange(1,4))
    if A<4:A=F(4)
    L=F(k,2)**(d-1);L2=F(k,2)**(d-2)
    g=[];x=[]
    for j in range(d):
     delta=F(rng.randrange(1,20),rng.randrange(1,15))*F(2)**rng.randrange(-6,7)
     # Force one known minimum gap, arbitrary other ratios in [1,A].
     y=[delta]+[delta*(1+(A-1)*F(rng.randrange(21),20))for _ in range(m-1)]
     rng.shuffle(y);g.append(y)
     z=[F(0)]
     for w in y:z.append(z[-1]+w)
     x.append(z)
    ds=list(map(min,g));D=max(range(d),key=lambda j:ds[j])
    V=[]
    for ij in product(range(m),repeat=d):
     a=sum(x[j][i]for j,i in enumerate(ij));b=sum(x[j][i+1]for j,i in enumerate(ij))
     V.append((b,a,ij))
    windows+=len(V);V.sort()
    R=[[0]*m for j in range(d)];Z=[];prev=None
    for b,a,ij in V:
     if prev is None or prev<=a:
      Z.append((a,b,ij));prev=b
      for j,i in enumerate(ij):R[j][i]+=1
    P=len(Z);pack_total+=P;stocks+=1
    u=[sum(v>0 for v in r)for r in R]
    for r in R:
     assert sum(r)==P and all(v<=L for v in r);assert sum(v>0 for v in r)>=P/L
     one_slices+=m;assertions+=m+2
    E=[sum((v-1)*(w-ds[j]) if v else A*ds[j]-w for v,w in zip(R[j],g[j]))for j in range(d)]
    raw=sum((v-1)*w for j in range(d)for v,w in zip(R[j],g[j]))
    assert raw==sum(E)+sum(ds[j]*(P-A*m+(A-1)*u[j])for j in range(d))
    S=sum(ds)*(A*m-P-(A-1)*P/L)
    assert all(e>=0 for e in E) and raw<=0 and sum(E)+(A-1)*sum(ds[j]*(u[j]-P/L)for j in range(d))<=S
    assert P<=A*m/(1+(A-1)/L)
    small=[[w<A*ds[j]/2 for w in g[j]]for j in range(d)]
    assert sum(s and not v for s,v in zip(small[D],R[D]))<=2*sum(E)/(A*ds[D])
    assertions+=5
    W=sum(sum(g[j])for j in range(d)if j!=D)
    for i,v in enumerate(R[D]):
     assert v<=1+W/g[D][i]<=1+W/ds[D];assertions+=1
    for j in range(d):
     for h in range(j):
      B={}
      for a,b,ij in Z:B[ij[j],ij[h]]=B.get((ij[j],ij[h]),0)+1
      assert all(v<=L2 for v in B.values())
      two_slices+=len(B);assertions+=len(B)
     if j==D:continue
     sm=sum(v for s,v in zip(small[j],R[j])if s);bi=P-sm
     assert sm<=u[D]*sum(small[j])*L2
     assert E[j]>=A*ds[j]*(bi-m)/4
     assertions+=2;large+=bi
 return dict(stocks=stocks,actual_sum_windows=windows,greedy_pack_total=pack_total,one_slices=one_slices,two_slices=two_slices,big_guard_uses=large,assertions=assertions)

def check():
 cases=[]
 for d,C,ks,rs in [
  (2,F(1,3),(300,1200),(5,11)),
  (2,F(1,5),(350,1800),(6,13)),
  (2,F(1,10),(500,2500),(6,17)),
  (3,F(1,6),(120,350),(3,7)),
  (3,F(1,10),(200,500),(3,7)),
  (3,F(1,20),(320,700),(3,7)),
  (4,F(1,10),(70,160),(2,4)),
  (4,F(1,20),(120,220),(2,4)),
  (5,F(1,25),(120,180),(2,3)),
  (5,F(1,40),(180,250),(2,3))]:
  for k,r in zip(ks,rs):cases.append(construct(d,C,k,r))
 return dict(debt_controls=debt_controls(),cases=cases,actual_stock_motifs=sum(x['motifs']for x in cases),aspect_gap_controls=sum(x['gap_controls']for x in cases),real_sum_windows_checked=sum(x['real_checked_windows']for x in cases),residue_cycles=sum(x['L']for x in cases))
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
