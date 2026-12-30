from fractions import Fraction as F
import itertools,math
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def mul(a,z):return tuple(z*x for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def qform(Q,v):return sum(v[i]*Q[i][j]*v[j] for i in range(2) for j in range(2))
def metric(d,epsilon):
 v=(-d[1],d[0]);n=dot(d,d)
 return [[(epsilon*d[i]*d[j]+v[i]*v[j])/n for j in range(2)] for i in range(2)]
def g_pair(a,b):
 t=det(a,b);assert t
 return F(a[1]-b[1],t),F(b[0]-a[0],t)
def hemi(D):
 S={}
 for v in D:
    u=(-v[1],v[0])
    for sg in (-1,1):
       g=mul(u,sg)
       for z in (-1,1):
          h=mul(v,z);step=min([F(1)]+[F(abs(dot(g,w)),2*abs(dot(h,w))) for w in D if dot(g,w) and dot(h,w)])
          w=add(g,mul(h,step));assert all(dot(w,q) for q in D)
          H=sum((dot(w,q)<0)<<i for i,q in enumerate(D));S[H]=w
 return S
def inv(Q):
 d=Q[0][0]*Q[1][1]-Q[0][1]**2;assert d>0 and Q[0][0]>0
 return [[Q[1][1]/d,-Q[0][1]/d],[-Q[1][0]/d,Q[0][0]/d]]
def test(n,common):
 if common:
    k=n-3;S=[(F(1),F(t)) for t in (1,3,2)]
    W={(0,1):(F(-4),F(1)),(1,2):(F(-4),F(1)),(0,2):(F(-5,2),F(1))}
    E=[(F(1),F(10+i)) for i in range(k)]
 else:
    k=n-4;assert k>=2
    S=[(F(-1),F(-1)),(F(1),F(2)),(F(1),F(3)),(F(-1),F(-4))];bank=hemi(S);W={}
    for i,j in itertools.combinations(range(4),2):
       A=((1<<(j-i+1))-1)<<i;H=(1<<i)|(1<<j)
       W[i,j]=next(g for m,g in bank.items() if m&A==H)
    t=next(t for t in range(10,100) if all(dot((F(1),F(t)),g) for g in W.values()))
    u=(F(1),F(t));eps=F(1,10)
    while not all(dot(u,g)*dot((-u[0],-u[1]+eps),g)<0 for g in W.values()):eps/=10
    E=[u,(-u[0],-u[1]+eps)]
    E += [(F(1),F(t+10+i)) for i in range(k-2)]
 D=E+S;assert len(D)==n and all(det(a,b) for a,b in itertools.combinations(D,2))
 if common:assert all(d[0]>0 for d in D)
 for (i,j),g in W.items():
    assert dot(g,S[i])<0 and dot(g,S[j])<0 and all(dot(g,S[h])>0 for h in range(i+1,j))
    assert any(dot(g,e)>0 for e in E[:1 if common else 2])
 delta=min(abs(det(a,b)) for a,b in itertools.combinations(D,2));M=max(sum(abs(x) for x in d) for d in D)+1;eta=delta/(4*M)
 s=F(1,10**10)
 while s*s*(M+M**3/eta**2)>=delta/(2*M):s/=10
 rho=[s**(2*(i+1)) for i in range(n)];P=[mul(d,t) for d,t in zip(D,rho)];epsilon=s**(4*n+4);Q=[metric(d,epsilon) for d in E]
 checked=reserved=0
 for i,j in itertools.combinations(range(n),2):
    if i<k:
       g=g_pair(D[i],D[j]);assert dot(g,D[i])==dot(g,D[j])==-1;qi=i;a=j
    else:
       g=W[i-k,j-k];qi=next(z for z,e in enumerate(E[:1 if common else 2]) if dot(g,e)>0);a=i;reserved+=1
    B=mul(g,s**(2*(a+1)-1));C=s**(2*(a+1)+2*(j+1));M0=Q[qi]
    radius=qform(inv(M0),B)/4-C;assert radius>0 and C>0
    mask=0
    for h,p in enumerate(P):
       z=C+dot(B,p)+qform(M0,p);assert z!=0
       if z<0:mask|=1<<h
    assert mask==((1<<i)|(1<<j)),(n,common,i,j,qi,mask)
    checked+=1
 print('common hemisphere' if common else 'arbitrary angular','stock',n+1,'exact minimum metric count',k,'all nonanchor pairs',checked,'reserved using existing shapes',reserved,'radial s',s)
for n in (6,8,12,20):test(n,False)
for n in (4,5,8,12):test(n,True)
