import math,random
from fractions import Fraction as F
from itertools import combinations
def L(P,i,j,T):
 x,y=P[i];u,v=P[j];d=x-u;assert d
 c=(y-v)/d;b=c*x-y;return c,b
def radial(P,i,j,T):
 c,b=L(P,i,j,T);q=T/2
 return (c-q)**2+b*b-(q*q-1)
def angles_pair(P,i,j,T):
 x,y=P[i];u,v=P[j];z=T*x-y;w=T*u-v
 return (y*v+1)/(y-v)+(z*w+1)/(z-w)-T*(x*u+1)/(x-u)
def sqrt_box(x):
 n=10**30;t=math.isqrt((n*n*x)//1)
 return F(t,n),F(t+1,n)
def smul(I,a):
 return min(I[0]*a,I[1]*a),max(I[0]*a,I[1]*a)
def iadd(I,J):return I[0]+J[0],I[1]+J[1]

def components(nodes,bad):
 parent={i:i for i in nodes}
 def find(i):
  while parent[i]!=i:parent[i]=parent[parent[i]];i=parent[i]
  return i
 for i,j in bad:parent[find(i)]=find(j)
 D={}
 for i in nodes:D.setdefault(find(i),[]).append(i)
 return list(D.values())
rng=random.Random(11876);stock=0;fullc=0;markedc=0;sparsec=0;checks=0;sharp=0
for m in (4,7,13,27):
 for trial in range(8):
  r=F(4+trial,3);q=(r+1/r)/2;k=(r-1/r)/2;T=2*q;t=F(trial+1,19)
  c=q+k*(1-t*t)/(1+t*t);b=2*k*t/(1+t*t)
  X=sorted(rng.sample(range(-20,21),m));M=F(20);s=F(min(v-u for u,v in zip(X,X[1:])))
  delta=F(1,10**(3+trial%4));E=[delta*rng.randrange(-10,11)/10 for x in X]
  P=[(F(x),c*x-b+e) for x,e in zip(X,E)]
  R={e:abs(radial(P,*e,T)) for e in combinations(range(m),2)}
  A=24*M**3/s**2+M+1;As=max(A,6*M*M/s+4*M*A/s)
  D=4*(1+M*M)*As*As/s**2;K=M*(1+D);gamma=k/(1+2*(M+1)/s)
  Ls=K/gamma*(1+k*(M+1)/gamma)+(M+1)*k*As*As/(2*gamma*gamma)
  B=max(Ls,6*M*M/s+4*M*Ls/s);Kf=M*(1+4*(1+M*M)*B*B/s**2);Lf=max(B,(Kf+k*(M+1)*Ls)/gamma)
  for f in sorted({0,(m-4)//2,m-4}):
   eps=sorted(R.values())[len(R)-f-1];bad={e for e,v in R.items() if v>eps};assert len(bad)<=f
   C=components(range(m),bad);assert len(C)>=4
   refs=[uu[0] for uu in C[:4]]
   tags={i:g for g,U in enumerate(C) for i in U}
   E0=list(combinations(refs,2))
   for j in range(m):
    if j in refs:continue
    L0=[i for i in refs if tags[i]!=tags[j]];assert len(L0)>=3
    E0.extend((i,j) for i in L0[:3])
   assert len(E0)+m==4*(m+1)-10
   for i,j in E0:assert R[tuple(sorted((i,j)))]<=eps;checks+=1
   assert max(abs(e) for e in E)<=Ls*eps;fullc+=1
   # Robust selected graph: K_(f+4) and f+3 contacts to refs.
   k0=f+4;refs0=list(range(k0));contacts={j:rng.sample(refs0,f+3) for j in range(k0,m)}
   F0=list(combinations(refs0,2))+[(i,j) for j,L0 in contacts.items() for i in L0]
   vals=sorted(R[tuple(sorted(e))] for e in F0);eps0=vals[len(vals)-f-1]
   bad0={tuple(sorted(e)) for e in F0 if R[tuple(sorted(e))]>eps0};assert len(bad0)<=f
   C0=components(refs0,[e for e in bad0 if e[0]<k0 and e[1]<k0]);assert len(C0)>=4
   ref4=[U[0] for U in C0[:4]]
   tag0={i:g for g,U in enumerate(C0) for i in U}
   for i,j in combinations(ref4,2):assert R[tuple(sorted((i,j)))]<=eps0
   for j in refs0:
    if j in ref4:continue
    q0=[i for i in ref4 if tag0[i]!=tag0[j]];assert len(q0)>=3 and all(R[tuple(sorted((i,j)))]<=eps0 for i in q0)
   for j,L0 in contacts.items():
    good=[i for i in L0 if tuple(sorted((i,j))) not in bad0];assert len(good)>=3
   assert max(abs(E[i]) for i in refs0)<=Ls*eps0
   assert max(abs(e) for e in E)<=Lf*eps0;sparsec+=1
  # Mark all pairs inside each of four components as arbitrary outliers,
  # regardless of their residual, and check the actual cross-component residual.
  tags={i:i%4 for i in range(m)};marked={e for e in R if tags[e[0]]==tags[e[1]]}
  C=components(range(m),marked);assert len(C)==4
  eg=max(v for e,v in R.items() if e not in marked)
  assert max(abs(e) for e in E)<=Ls*eg;markedc+=1;stock+=1
# Sharp zero-error obstruction with m-3 bad edges and exactly three bad components.
for m in range(4,51):
 T=F(5,2);xs=[-1,0]+list(range(5,5+m-3));P=[(F(x),2*F(x)) for x in xs]+[(F(1),F(1,2))]
 bad={e for e in combinations(range(m),2) if radial(P,*e,T)}
 assert len(bad)==m-3 and len(components(range(m),bad))==3
 sharp+=1
print('noisy stocks',stock,'full outlier budget controls',fullc,'arbitrary component masks',markedc,'sparse fault-tolerant inventory controls',sparsec,'selected residual checks',checks,'sharp zero-error failure-gap controls',sharp,'PASS')
