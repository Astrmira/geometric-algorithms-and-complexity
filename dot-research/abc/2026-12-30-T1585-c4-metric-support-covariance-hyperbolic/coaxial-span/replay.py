from fractions import Fraction as F
from itertools import combinations
import math,random

def constraints(P,i,j):
 a,b=P[i],P[j];v=(-(b[1]-a[1]),b[0]-a[0]);lower=[];upper=[];direct=[]
 for k,p in enumerate(P):
    if k in (i,j):continue
    C=(p[0]-a[0])*(p[0]-b[0]);R=(p[1]-a[1])*(p[1]-b[1]);H=2*sum(v[l]*(p[l]-a[l]) for l in range(2))
    if H==0:direct.append((F(R),F(C)))
    else:(upper if H>0 else lower).append((F(R,H),F(C,H)))
 return lower,upper,direct

def restrict(lo,hi,m,b):
 # m*rho+b>0, on a currently open interval.
 if m==0:
    if b<=0:return None
 elif m>0:lo=max(lo,-b/m)
 else:
    t=-b/m;hi=t if hi is None else min(hi,t)
 return None if hi is not None and lo>=hi else (lo,hi)

def all_direct(D):
 out=(F(0),None)
 for m,b in D:
    out=restrict(*out,m,b)
    if out is None:return None
 return out

def fm(P,i,j):
 L,U,D=constraints(P,i,j)
 return all_direct(D+[(u-l,a-b) for l,b in L for u,a in U])

def envelope_max(lines):
 # (slope,intercept,start) for x increasing, start None means -infinity.
 best={}
 for m,b in lines:best[m]=max(best.get(m,b),b)
 E=[]
 for m,b in sorted(best.items()):
    while E:
       p,q,start=E[-1];t=(q-b)/(m-p)
       if start is not None and t<=start:E.pop()
       else:break
    E.append((m,b,t if E else None))
 return E

def interval_env(P,i,j):
 L,U,D=constraints(P,i,j);z=all_direct(D)
 if z is None or not L or not U:return z
 L=envelope_max(L);U=[(-m,-b,s) for m,b,s in envelope_max([(-m,-b) for m,b in U])]
 def active(E,x):
    g=0
    while g+1<len(E) and E[g+1][2]<=x:g+=1
    return g
 lo,hi=z;I,J=active(L,lo),active(U,lo);parts=[]
 while hi is None or lo<hi:
    nxt=[t for t in (L[I+1][2] if I+1<len(L) else None,U[J+1][2] if J+1<len(U) else None,hi) if t is not None]
    zhi=min(nxt) if nxt else None
    a,b,_=U[J];c,d,_=L[I]
    q=restrict(lo,zhi,a-c,b-d)
    if q is not None:parts.append(q)
    if zhi is None or zhi==hi:break
    lo=zhi
    if I+1<len(L) and L[I+1][2]==lo:I+=1
    if J+1<len(U) and U[J+1][2]==lo:J+=1
 if not parts:return None
 for q,p in zip(parts,parts[1:]):assert q[1]==p[0],(P,i,j,parts)
 return parts[0][0],parts[-1][1]

def contains(I,x):
 return I[0]<x and (I[1] is None or x<I[1])

def stab(S):
 S=list(S);selected=[];dual=[]
 while S:
    finite=[I for I in S if I[1] is not None]
    if not finite:
       x=max(I[0] for I in S)+1;selected.append(x);dual.append(S[0]);break
    W=min(finite,key=lambda I:I[1]);r=W[1]
    H=[I for I in S if I[0]<r];x=(max(I[0] for I in H)+r)/2
    assert all(contains(I,x) for I in H)
    selected.append(x);dual.append(W);S=[I for I in S if I[0]>=r]
 return selected,dual

def physical(P,i,j,rho):
 L,U,D=constraints(P,i,j)
 assert all(a*rho+b>0 for a,b in D)
 lo=max((a*rho+b for a,b in L),default=None)
 hi=min((a*rho+b for a,b in U),default=None)
 assert lo is None or hi is None or lo<hi
 t=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0)
 a,b=P[i],P[j];v=(-(b[1]-a[1]),b[0]-a[0])
 z=(F(a[0]+b[0],2)+t*v[0],rho*F(a[1]+b[1],2)+t*v[1]);c=(z[0],z[1]/rho)
 power=lambda p:(p[0]-c[0])**2+rho*(p[1]-c[1])**2
 R=power(a);assert R>0 and R==power(b)
 slack=[power(p)-R for k,p in enumerate(P) if k not in (i,j)]
 assert all(s>0 for s in slack)
 return min(slack) if slack else R

rng=random.Random(49315);checks=empty=col=0
for n in range(3,16):
 for _ in range(18):
    P=sorted(set((rng.randrange(-7,8),rng.randrange(-7,8)) for j in range(n+5)))[:n]
    assert len(P)==n
    for i,j in combinations(range(n),2):
       a,b=fm(P,i,j),interval_env(P,i,j);assert a==b,(P,i,j,a,b);checks+=1
       empty+=a is None;col+=len(constraints(P,i,j)[2])>0
print('exact interval envelope/FM controls',checks,'empty',empty,'pairs with collinear outsiders',col)
P=[[-113282224,2000000000],[-604399195,518132519],[-147215600,421865435],[1955653045,606165410],[-272433342,-193925224],[-845566823,158284493],[-80646699,-2000000000],[-1715762869,552216277]]
S={(i,j):fm(P,i,j) for i,j in combinations(range(8),2)}
assert all(I is not None for I in S.values())
assert all(I==interval_env(P,*e) for e,I in S.items())
A=min(I[1] for I in S.values() if I[1] is not None);B=max(I[0] for I in S.values())
assert 0<A<B
left=[e for e,I in S.items() if I[1]==A];right=[e for e,I in S.items() if I[0]==B]
assert all(a<A or b is None or b>B for a,b in S.values())
pal,dual=stab(S.values());assert len(pal)==len(dual)==2
ratio=B/A
T=10**8;G=F(math.isqrt((ratio.numerator*T*T)//ratio.denominator)+1,T)
assert ratio<G*G<F(19901,500)**2
da=min([A]+[A-a for a,b in S.values() if a<A])/2
db=min([B]+[b-B for a,b in S.values() if b is not None and b>B])/2
while (B+db)/(A-da)>=G*G:da/=2;db/=2
L,H=A-da,B+db
assert 0<L<A<B<H and H/L<G*G
counts=[0,0];slacks=[]
for e,I in S.items():
 t=0 if contains(I,L) else 1;rho=(L,H)[t];assert contains(I,rho)
 counts[t]+=1;slacks.append(physical(P,*e,rho))
print('extremal pair interval endpoints A',A,'left',left,'B',B,'right',right)
print('exact spread squared infimum',ratio,'decimal axis ratio',math.sqrt(float(ratio)))
print('strict rational upper G',G,float(G),'rho_low',L,'rho_high',H,'ratio below square',H/L<G*G)
print('literal all-pair physical witnesses',counts,'outsider signs',len(slacks)*6,'positive min',min(slacks)>0)
