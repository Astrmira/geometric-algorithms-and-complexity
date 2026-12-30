#!/usr/bin/env python3
from fractions import Fraction as F
import itertools,json,math,random
rng=random.Random(724)
def val(q,t):return sum(c*t**j for j,c in enumerate(q))
def det(A):
 A=[list(r) for r in A];n=len(A);p=1;sg=1
 for k in range(n-1):
  if not A[k][k]:
   j=next((j for j in range(k+1,n) if A[j][k]),None)
   if j is None:return 0
   A[k],A[j]=A[j],A[k];sg=-sg
  d=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    a=A[i][j]*d-A[i][k]*A[k][j];assert a%p==0;A[i][j]=a//p
  for i in range(k+1,n):A[i][k]=0
  p=d
 return sg*A[-1][-1]
def sg(z):return (z>0)-(z<0)
def delta(X,S):
 a=X[S[0]]
 return det([[X[j][i]-a[i] for i in range(4)] for j in S[1:]])
def parity(S):return -1 if sum(a>b for i,a in enumerate(S) for b in S[i+1:])%2 else 1
def intscale(A):
 den=[math.lcm(*(v[j].denominator for v in A)) for j in range(4)]
 return [[int(x*d) for x,d in zip(v,den)] for v in A]
def facets(A):
 X=intscale(A);n=len(X);ch={};W={}
 for a,b,c in itertools.combinations(range(n),3):
  u=[y-x for x,y in zip(X[a],X[b])];v=[y-x for x,y in zip(X[a],X[c])]
  W[a,b,c]=[u[i]*v[j]-u[j]*v[i] for i,j in itertools.combinations(range(4),2)]
 for S in itertools.combinations(range(n),5):
  a,b,c,d,e=S;r=W[a,b,c];q=W[a,d,e];z=r[0]*q[5]-r[1]*q[4]+r[2]*q[3]+r[3]*q[2]-r[4]*q[1]+r[5]*q[0]
  assert z!=0,("zero",S);ch[S]=sg(z)
  if n<=6:assert z==delta(X,S)
 fs=[]
 for f in itertools.combinations(range(n),4):
  g=0;ok=True
  for x in range(n):
   if x in f:continue
   S=f+(x,);a=parity(S)*ch[tuple(sorted(S))]
   if g and g!=a:ok=False;break
   g=a
  if ok:fs.append(f)
 return fs,ch
def exposures(S,H,t):
 Y=[val(q,t) for q in H];E=set()
 for a,b in itertools.combinations(range(len(S)),2):
  m=(Y[b]-Y[a])/(S[b]-S[a]);d=Y[a]-m*S[a]
  for i in range(len(S)):
   if i not in (a,b):assert Y[i]-m*S[i]-d!=0,"triple tie"
  if all(Y[i]-m*S[i]-d>0 for i in range(len(S)) if i not in (a,b)):E.add((a,b))
 return E,Y
def run(name,x,S,H,lam_exp,types=None):
 M=len(x);k=len(S[0]);L=F(1,2**lam_exp);assert len(x)>=5 and sorted(x)==x and len(set(x))==M
 E={};A=[];local_facets=[];local_color=[];identity=0;normcheck=0;local_signs=0
 for i,a in enumerate(x):
  y=(2*a**3/3,a**4/6);v=(2*a*a,2*a**3/3);B=[];LIFT=[]
  for s,(gamma,beta,alpha) in zip(S[i],H[i]):
   assert alpha==s*s;w1=(4*a*s*s-beta)/3;w2=(gamma-a*a*s*s+3*a*w1)/6
   B.append((w1,w2));LIFT.append([s,w1,w2,s*s])
   u=a+L*s;Z=[y[j]+L*s*v[j]+L*L*B[-1][j] for j in range(2)]
   P=[u,L*L*Z[0],L*L*Z[1]];d=sum(z*z for z in P)
   A.append([u,*Z,d])
   Q=[2*z/(1+d) for z in P]+[(d-1)/(d+1)]
   assert sum(z*z for z in Q)==1;normcheck+=1
  fs,ch=facets(LIFT);local_facets.append(set(fs));local_signs+=len(ch)
  if types is not None:assert len(set(ch.values()))==1
  for j,t in enumerate(x):
   if i==j:continue
   D=a*a+4*a*t+t*t;w=(3*(a+t)/D,6/D)
   for m,s0 in enumerate(S[i]):
    assert D*(s0*s0-w[0]*B[m][0]+w[1]*B[m][1])==val(H[i][m],t);identity+=1
   E[i,j],Y=exposures(S[i],H[i],t)
   if types is not None:
    a0,h=types[j];assert(a0,h) in E[i,j]
    idx=[b for b in range(k) if b!=h]
    sl=[(Y[b]-Y[a])/(S[i][b]-S[i][a]) for a,b in zip(idx,idx[1:])]
    assert all(a<b for a,b in zip(sl,sl[1:])),("not convex removed",i,j)
    assert all(b==a+1 or h in (a,b) for a,b in E[i,j])
 F0,ch=facets(A);N=M*k
 # all reciprocal support predictions are actual facets
 PRED=set()
 for i,j in itertools.combinations(range(M),2):
  for e,f in itertools.product(E[i,j],E[j,i]):
   PRED.add(tuple(i*k+z for z in e)+tuple(j*k+z for z in f))
 assert PRED<=set(F0)
 # On the entire interior-only old stock the same macro restrictions
 # hold for every nonadjacent macro grouping (not just one chosen class).
 cross=0;single=0;multi=0
 def madj(a,b):return abs(a-b)==1 or abs(a-b)==M-1
 for f in F0:
  G={}
  for u in f:G.setdefault(u//k,[]).append(u%k)
  if any(0 in v or k-1 in v for v in G.values()):continue
  if any(madj(a,b) for a,b in itertools.combinations(G,2)):continue
  if len(G)>2:raise AssertionError(("multi",f))
  if len(G)==2:
   assert all(len(v)==2 for v in G.values()) and f in PRED;cross+=1
  if len(G)==1:
   i,v=next(iter(G.items()));assert tuple(v) in local_facets[i];single+=1
 # Explicit all-facet constant-fraction certificate for homogeneous type schedule.
 ind=None;bound=None
 if types is not None:
  choices=[]
  for d in [-1,1]:
   U=[]
   for i,(a,h) in enumerate(types):
    Q=[b for b in range(1,k-1) if (b-h)*d>0]
    U.append(max(([b for b in Q if b%2==c] for c in [0,1]),key=len))
   choices.append(U)
  U=max(choices,key=lambda u:sum(map(len,u)));cols=[i%2 for i in range(M)]
  if M%2:cols[-1]=2
  Is=[{i*k+b for i in range(M) if cols[i]==c for b in U[i]} for c in range(3)]
  I=max(Is,key=len);assert not any(set(f)<=I for f in F0);ind=len(I);bound=math.ceil(M*(k-3)/12);assert ind>=bound
 print(json.dumps(dict(name=name,N=N,macros=M,k=k,lambda_exp=lam_exp,true_facets=len(F0),rank5_signs=len(ch),local_rank5_signs=local_signs,reciprocal_actual_facets=len(PRED),interior_nonneighbor_macro_cross_facets=cross,interior_single_local_facets=single,local_identities=identity,unit_sphere_points=normcheck,independent_certificate=ind,independence_bound=bound),sort_keys=True),flush=True)
for k,pairs in [(5,[(0,2),(0,3),(2,3),(0,4),(1,4),(3,4)]),(6,[(0,2),(0,3),(1,4),(2,5),(4,5)])]:
 m=len(pairs);M=4 if k==5 else 5;Q=[M**(12*(k-b)) for b in range(1,k+1)]
 x=[F(16*k*k,Q[h]*(h-a)**2) for a,h in pairs];order=sorted(range(m),key=lambda i:x[i]);x=[x[i] for i in order];types=[pairs[i] for i in order]
 S=[F(b) for b in range(1,k+1)];H=[]
 for i,s in enumerate(S):H.append([F(1,Q[i]**2)+F(rng.randint(-10,10),2**400),-F(16*k*k,Q[i])+F(rng.randint(-10,10),2**400),s*s])
 run("priority-star",x,[S[:] for _ in x],[H[:] for _ in x],768,types)
# Arbitrary leaf-specific stocks, no priority or common pair schedule.
rng=random.Random(724)
k=5;m=5;x=[F(i+1,2) for i in range(m)];S=[];H=[]
for i in range(m):
 p=sorted(F(j,7) for j in rng.sample(range(1,101),k));assert len(set(p))==k
 S.append(p);H.append([[F(rng.randint(-200,200),17),F(rng.randint(-200,200),19),b*b] for b in p])
run("free-leaf-specific",x,S,H,128)
