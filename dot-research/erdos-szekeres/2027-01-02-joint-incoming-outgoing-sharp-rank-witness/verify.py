#!/usr/bin/env python3
"""All small compatible outgoing/incoming rank-ideal pairs, exact physical joint witnesses."""
from fractions import Fraction as F
import itertools,math,collections,json,pathlib,hashlib

def det(P,i,j,k):a,b,c=P[i],P[j],P[k];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def slope(p,q):return (q[1]-p[1])/(q[0]-p[0])
def root(h):return F(1)/(1+h),h/(1+h)
def arm(h,u,c,eta):
 # Narrow slope intervals with disjoint anti-ordered arms.
 d=eta/(100*(h+1));k=eta/(16*(1+3*d));A=[]
 for j in range(1,u):
  x=1+d*F(j,u);A.append((x,(h+eta/4)*x+k*x*x))
 for j in range(1,c):
  x=1+2*d+d*F(j,c);A.append((x,(h-eta/4)*x-k*x*x))
 return A

def construct(a,b,T,I):
 # T ascending u, descending c; choose beta strictly decreasing.
 beta=[F(2*(len(T)-j)+1) for j in range(len(T))];alpha=[]
 for u,c in I:
  lo=max([F(0)]+[h for (v,d),h in zip(T,beta) if u+v>a]);hi=min([F(2*len(T)+5)]+[h for (v,d),h in zip(T,beta) if c+d>b]);assert lo<hi
  k=2
  while True:
   h=lo+(hi-lo)/k
   if h>0 and h not in beta+alpha:break
   k+=1
  alpha.append(h)
 B=[(0,h,u,c) for (u,c),h in zip(T,beta)]+[(1,h,c,u) for (u,c),h in zip(I,alpha)]
 eta=min([F(1,10)]+[h/10 for _,h,_,_ in B]+[abs(h-z)/10 for _,h,_,_ in B for _,z,_,_ in B if h!=z])
 for h in alpha:
  for z in beta:
   r=tuple(-x for x in root(h));s=root(z);g=slope(r,s);assert min(h,z)<g<max(h,z);eta=min(eta,(g-min(h,z))/10,(max(h,z)-g)/10)
 # For a=2, a sole bad direct crossing can use a single cap-arm edge on each side in a cup. Move the incoming cap arm internal slopes above that cross slope. b=2 is dual.
 special={};modified={}
 for oi,((u,c),z) in enumerate(zip(T,beta)):
  for ii,((v,d),h) in enumerate(zip(I,alpha),len(T)):
   g=slope(tuple(-x for x in root(h)),root(z))
   if a==2 and h<z and u==v==1 and c>=2 and d>=2:
    assert ii not in modified;L=(g+z)/2;modified[ii]=(1,L,min(L-g,z-L)/10);special[oi,ii]=1
   if b==2 and h>z and c==d==1 and u>=2 and v>=2:
    assert ii not in modified;L=(z+g)/2;modified[ii]=(-1,L,min(L-z,g-L)/10);special[oi,ii]=-1
 # Build separated boxes; the direct crossing slope relations are exact checks, including special cases.
 e=F(1,4)
 while True:
  G=[]
  for j,(side,h,u,c) in enumerate(B):
   x,y=root(h)
   if j in modified:
    sg,L,d=modified[j];assert side and (c==1 if sg==1 else u==1);n=u if sg==1 else c;k=d/(4*n);A=[(F(t),L*t+sg*k*t*t) for t in range(1,n)]
   else:A=arm(h,u,c,eta)
   Q=[(x,y)]+[(x+e*X,y+e*Y) for X,Y in A];G.append([(-x,-y) for x,y in Q] if side else Q)
  ok=True;sl=[]
  for i,(side,h,u,c) in enumerate(B):
   for x in G[i]:
    if not(h-eta<slope((F(0),F(0)),x)<h+eta):ok=False
   zz=[slope(p,q) for p,q in itertools.combinations(G[i],2) if (q[0]-p[0])*(q[1]-p[1])>0];sl.append(zz)
  for i,(side,h,u,c) in enumerate(B):
   for j,(side2,h2,u2,c2) in enumerate(B):
    if i>=j:continue
    for p in G[i]:
     for q in G[j]:
      if side==side2:
       if (q[0]-p[0])*(q[1]-p[1])>=0:ok=False
      else:
       assert side==0 and side2==1
       g=slope(p,q);sp=special.get((i,j),0)
       if sp==1:
        if not all(z>g for z in sl[i]+sl[j]):ok=False
       elif sp==-1:
        if not all(z<g for z in sl[i]+sl[j]):ok=False
       elif h2<h:
        if not(all(z<g for z in sl[j]) and all(z>g for z in sl[i])):ok=False
       else:
        if not(all(z>g for z in sl[j]) and all(z<g for z in sl[i])):ok=False
  if ok:break
  e/=2
 P=sorted([(F(0),F(0))]+[p for Q in G for p in Q]);N=len(P);assert len({x for x,y in P})==len({y for x,y in P})==N;p=P.index((F(0),F(0)))
 old=[(i,j,k,det(P,i,j,k)) for i,j,k in itertools.combinations(range(N),3)];ys=[(i,j,P[j][1]-P[i][1]) for i,j in itertools.combinations(range(N),2)]
 e=F(1,2)
 while True:
  Q=[(x,y+(e**(i+1) if i!=p else 0)) for i,(x,y) in enumerate(P)]
  if all((Q[j][1]-Q[i][1])*s>0 for i,j,s in ys) and all((d:=det(Q,i,j,k)) and (not s or d*s>0) for i,j,k,s in old):break
  e/=2
 L=math.lcm(*(x.denominator for q in Q for x in q));Q=[(int(x*L),int(y*L)) for x,y in Q];assert Q[p]==(0,0)
 return Q,p

def ideal(P,S,rev):
 S=sorted(S);U={};C={};T={i:set() for i in S}
 if not rev:
  for j in reversed(S):
   for i in S:
    if i>=j or P[i][1]>=P[j][1]:continue
    u=U[i,j]=max([1]+[1+U[j,k] for k in S if k>j and (j,k) in U and det(P,i,j,k)>0]);c=C[i,j]=max([1]+[1+C[j,k] for k in S if k>j and (j,k) in C and det(P,i,j,k)<0]);T[i].update(itertools.product(range(1,u+1),range(1,c+1)))
 else:
  for i in S:
   for j in S:
    if i>=j or P[i][1]>=P[j][1]:continue
    u=U[i,j]=max([1]+[1+U[k,i] for k in S if k<i and (k,i) in U and det(P,k,i,j)>0]);c=C[i,j]=max([1]+[1+C[k,i] for k in S if k<i and (k,i) in C and det(P,k,i,j)<0]);T[j].update(itertools.product(range(1,u+1),range(1,c+1)))
 return T,U,C

def bank(a,b):
 for k in range(min(a,b)+1):
  for u in itertools.combinations(range(1,a+1),k):
   for c in itertools.combinations(range(1,b+1),k):yield list(zip(u,c[::-1]))
W=lambda T:sum(u+c-1 for u,c in T)
compatible=lambda a,b,T,I:all(u+v<=a or c+d<=b for u,c in T for v,d in I)
cells=lambda T:set().union(*(set(itertools.product(range(1,u+1),range(1,c+1))) for u,c in T)) if T else set()
def verify(a,b,T,I,S):
 assert compatible(a,b,T,I) and not(cells(T)&{(a+1-u,b+1-c) for u,c in cells(I)});P,p=construct(a,b,T,I);n=len(P);assert n==1+W(T)+W(I) and len({x for x,y in P})==len({y for x,y in P})==n and all(det(P,*q) for q in itertools.combinations(range(n),3));X,U,C=ideal(P,range(n),False);Y,V,H=ideal(P,range(n),True);assert X[p]==cells(T) and Y[p]==cells(I);assert max([0]+list(U.values())+list(V.values()))<=a and max([0]+list(C.values())+list(H.values()))<=b,(a,b,T,I,P,p,U,C,V,H)
 for u,c in T:assert sum((U[i,j],C[i,j])==(u,c) for i,j in U if i==p)==1
 for u,c in I:assert sum((V[i,j],H[i,j])==(u,c) for i,j in V if j==p)==1
 for i in range(n):
  if i==p:continue
  J=[j for j in range(n) if j!=i];q=ideal(P,J,False)[0][p];r=ideal(P,J,True)[0][p];assert q<=X[p] and r<=Y[p] and (q<X[p] or r<Y[p])
 S.append(dict(a=a,b=b,T=T,I=I,p=p,P=[[str(x),str(y)] for x,y in P]));return n
S=[];counts={};pts=drops=0
for a in range(1,4):
 for b in range(1,4):
  B=list(bank(a,b));num=mx=0
  for T in B:
   for I in B:
    if not compatible(a,b,T,I):continue
    n=verify(a,b,T,I,S);num+=1;mx=max(mx,n);pts+=n;drops+=n-1
  m=min(a,b);M=max(a,b);assert mx==(1+m*m+(m-1)**2 if m==M else 1+m*(m+M-1));counts[f'{a},{b}']=[num,mx]
for a,b in ((4,4),(4,5),(5,4),(5,5),(2,6),(6,2)):
 m=min(a,b);M=max(a,b)
 if m==M:T=[(i,m-i) for i in range(1,m)];I=[(i,m+1-i) for i in range(1,m+1)];want=1+m*m+(m-1)**2
 else:T=[(i,m+1-i) for i in range(1,m+1)];I=[(i,M-i) for i in range(1,m+1)];want=1+m*(m+M-1)
 if a>b:T=[(c,u) for u,c in T[::-1]];I=[(c,u) for u,c in I[::-1]]
 n=verify(a,b,T,I,S);assert n==want;pts+=n;drops+=n-1
raw=json.dumps(S,separators=(',',':')).encode();pathlib.Path('joint-rank-witness-stocks.json').write_bytes(raw);print(json.dumps(dict(stocks=len(S),points=pts,deletion_controls=drops,counts=counts,stock_sha=hashlib.sha256(raw).hexdigest()),sort_keys=True))
