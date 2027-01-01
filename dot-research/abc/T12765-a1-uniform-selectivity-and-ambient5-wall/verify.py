from fractions import Fraction as F
from itertools import combinations
from math import isqrt
import random,json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def dot(p,q):return sum(a*b for a,b in zip(p,q))
def dist(p,q):return sum((a-b)**2 for a,b in zip(p,q))
def md(d):return (d+3)*2**d//4
def ld(d):return (d+3)//4
def td(d,K):return (K+ld(d)-1)//ld(d)
def canonical(d):
 L=2**d;R=[];ids={}
 for h in range(d+1):
  w=2**h;v=2**(d-h)
  for a in range(0,L//w,2):
   for b in range(0,L//v,2):
    ids[h,a,b]=len(R);R.append((a*w,-(a+1)*w,b*v,-(b+1)*v))
 ck(len(R)==md(d));T=set()
 for x in range(L):
  for y in range(L):
   mask=0
   for h in range(d+1):
    j=ids.get((h,x//2**h,y//2**(d-h)))
    if j is not None:mask|=1<<j
   T.add(mask)
 return R,T
def max_unhit(T,S):return max((h.bit_count() for h in T if not h&S),default=0)
stats=dict(arithmetic_banks=0,canonical_d=0,canonical_retained_searches=0,canonical_distinct_traces=0,finite_hitting_banks=0,heavy_traces=0,clone_padding_memberships=0,landmark_physical_queries=0,landmark_squared_distances=0,ordinary5_source_witnesses=0,ordinary5_actual_distances=0)
for n in range(2,401):
 for K in range(1,n//2+1):
  d=1
  while md(d+1)<=n:
   d+=1
  while md(d)*td(d,K)>n:d-=1
  m,L,t=md(d),ld(d),td(d,K)
  ck(d>=1 and m*t<=n and m*5*t>2*n);ck(L*t>=K)
  ck(2**(d-1)*L*2<=m)
  ck(8*L>=d+3);ck((n+2*K)<=K*(2**(2*d+2)))
  # An integral version of n/5*min(1,L/K) and log upper.
  ck(5*m*K>=n*min(K,L))
  stats['arithmetic_banks']+=1
rng=random.Random(144217)
for d in range(1,9):
 R,T=canonical(d);m=len(R)
 Slist=list(range(1<<m)) if d<=3 else [0,(1<<m)-1]+[rng.getrandbits(m) for _ in range(100)]
 for S in Slist:
  U=m-S.bit_count();x=max_unhit(T,S)
  ck(x*2**(d-1)>=U)
  if S.bit_count()<=m//2:ck(x>=ld(d))
  stats['canonical_retained_searches']+=1
 stats['canonical_d']+=1;stats['canonical_distinct_traces']+=len(T)
def bank(d,t,pad):
 R,T=canonical(d);k=ld(d);heavy=[h for h in sorted(T) if h.bit_count()>=k]
 ranks=[{x:5**i for i,x in enumerate(sorted(set(r[j] for r in R)))} for j in range(4)]
 X=[tuple(F(ranks[j][r[j]]) for j in range(4)) for r in R]
 maxp=max(max(p) for p in X)
 P=[(p[0]+F(a+1,10*t),)+p[1:] for p in X for a in range(t)]
 P.extend((F(10*(maxp+1)+j),)*4 for j in range(pad))
 ck(len(P)==len(X)*t+pad);ck(len(set(P))==len(P))
 FAM=[]
 for mask in heavy:
  inds={i for i in range(len(R)) if mask>>i&1}
  B=[max(X[i][j] for i in inds) for j in range(4)]
  u=tuple(1/b for b in B);b=F(9,2)
  expected={i*t+j for i in inds for j in range(t)}
  ck(len(expected)>=k*t);ck(all(dot(u,P[j])<b if j in expected else dot(u,P[j])>b for j in range(len(P))))
  FAM.append((expected,u,b));stats['clone_padding_memberships']+=len(P)
 stats['finite_hitting_banks']+=1;stats['heavy_traces']+=len(heavy)
 return P,FAM,k*t
for d,t,pad in [(1,1,0),(1,3,1),(2,1,2),(2,3,3),(3,1,0),(3,2,3),(4,1,2),(4,2,5)]:
 P,FAM,K=bank(d,t,pad)
 # All strict finite heavy traces become actual Euclidean top-K constraints.
 normed=[]
 for I,u,b in FAM:
  q=tuple(v/u[3] for v in u[:3]);b1=b/u[3]
  normed.append((I,q,b1))
 slack=min(abs(dot(q,p[:3])+p[3]-b) for I,q,b in normed for p in P)
 C=1+max(abs(p[3])+dot(p[:3],p[:3]) for p in P);C=C.numerator//C.denominator+2;M=int(32*C/slack)+1
 V=[];E=[]
 for p in P:
  z2=F(C)+p[3]-dot(p[:3],p[:3])/4;y=z2*M*M;z=F(isqrt(y.numerator//y.denominator),M)
  er=z2-z*z;ck(0<=er<slack/4);V.append(tuple(-v/2 for v in p[:3])+(z,));E.append(er)
 ck(len(set(V))==len(V))
 for I,q,b in normed:
  D=[dist(v,q+(F(0),)) for v in V];o=sorted(range(len(V)),key=lambda j:(D[j],j));ck(set(o[:K])<=I);ck(set(o[:len(I)])==I)
  for j,p in enumerate(P):ck(D[j]==dot(q,q)+C+dot(q,p[:3])+p[3]-E[j])
  stats['landmark_physical_queries']+=1;stats['landmark_squared_distances']+=len(V)
 # Ordinary ambient 5, exact rational spherical realization.
 pmax=1+max(max(p) for p in P);shift=20*pmax
 X=[tuple(a-shift for a in p) for p in P];fam=[(I,u,b-shift*sum(u)) for I,u,b in FAM]
 ck(all(b<0 for I,u,b in fam))
 # All trace constraints are checked in rational spherical formula. Literal full-distance replay for all small banks;
 # on largest banks use a deterministic witness subsample, separately count actual controls.
 bound=max(dot(p,p) for p in X);mu=min(abs(dot(u,p)-b)/abs(b) for I,u,b in fam for p in X)
 delta=mu/(100*(1+bound)*(1+mu));ck(32*delta*delta*bound<mu)
 W=[];nr=[]
 for p in X:
  ar=delta*delta*dot(p,p);Q=tuple(2*delta*v/(1+ar) for v in p)+((1-ar)/(1+ar),)
  ck(dot(Q,Q)==1);W.append(Q);nr.append(ar)
 ck(len(set(W))==len(W))
 N=len(X);num_src=N+((t+d)%2);ts=[2+F(i,num_src) for i in range(num_src)]
 src=[(F(0),)*4+(v,) for v in ts];stock=W+src;ck(len(set(stock))==N+num_src)
 selected=fam if d<=3 else fam[::max(1,len(fam)//15)]
 sids=range(num_src) if d<=2 else sorted(set([0,1,num_src//2,num_src-1]+list(range(0,num_src,max(1,num_src//8)))))
 for I,u,b in selected:
  for i in sids:
   ti=ts[i];q=tuple(-(ti-1)**2*v/(4*delta*abs(b)) for v in u)+(ti,)
   D=[dist(v,q) for v in stock];o=sorted(range(len(stock)),key=lambda j:(D[j],j));R=o.index(N+i)+1
   ck(R==len(I)+1>K);ck(set(o[:R-1])==I);ck(set(o[:R//2])<=I)
   for j,p in enumerate(X):
    ck((1+nr[j])*(D[j]-D[N+i])==(ti-1)**2*(dot(u,p)-b)/abs(b)+(ti+1)**2*nr[j])
   for j in range(num_src):ck(D[N+j]-D[N+i]==(ts[j]-ti)**2)
   stats['ordinary5_source_witnesses']+=1;stats['ordinary5_actual_distances']+=len(stock)
print(json.dumps(dict(checks=checks,stats=stats),sort_keys=True))
