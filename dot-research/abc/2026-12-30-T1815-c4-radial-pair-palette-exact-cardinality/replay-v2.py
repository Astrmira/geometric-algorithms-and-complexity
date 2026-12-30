import itertools,math
from fractions import Fraction as F

def ordered_chambers(n,order,z):
 full=(1<<n)-1;m=z;A=[]
 for k in order:A.append(m);m^=1<<k
 return A+[m^full for m in A]
def good(n,S):
 for i in range(n):
    for j in range(i+1,n):
       I=((1<<(j-i+1))-1)<<i;H=(1<<i)|(1<<j)
       if not any(m&I==H for m in S):return False
 return True
for n in (4,5):
 tot=ok=0
 for P in itertools.permutations(range(1,n)):
    order=(0,)+P
    for z in range(0,1<<n,2):
       tot+=1;ok+=good(n,ordered_chambers(n,order,z))
 assert (tot,ok)==((48,10) if n==4 else (384,0))
 print('ordered hemisphere extremum enumeration n',n,'cases',tot,'all pair success',ok)
assert good(4,ordered_chambers(4,(0,1,2,3),6))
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
s=F(1,10**10);M=100;eta=F(1,4*M)
assert s*s*(M+M**3/eta**2)<F(1,2*M)
for n in (4,8,12,20):
 D=[(F(1),F(10+i)) for i in range(n-4)]+[(F(-1),F(-1)),(F(1),F(2)),(F(1),F(3)),(F(-1),F(-4))]
 assert all(det(a,b) for a,b in itertools.combinations(D,2)) and all(dot(d,d)<M*M for d in D)
 rho=[s**(2*(i+1)) for i in range(n)];P=[mul(d,t) for d,t in zip(D,rho)];epsilon=s**(4*n+4);Q=[metric(d,epsilon) for d in D]
 S=hemi(D);I=[[F(1),F(0)],[F(0),F(1)]]
 checked=circle=anchor=0
 for i,j in itertools.combinations(range(n),2):
    if i<n-4:
       g=g_pair(D[i],D[j]);assert dot(g,D[i])==dot(g,D[j])==-1;M0=Q[i]
    else:
       A=((1<<(j-i+1))-1)<<i;H=(1<<i)|(1<<j)
       g=next(g for m,g in S.items() if m&A==H);M0=I;circle+=1
    if i<n-4:B=mul(g,s**(2*(j+1)-1));C=s**(4*(j+1))
    else:B=mul(g,s**(2*(i+1)-1));C=s**(2*(i+1)+2*(j+1))
    radius=qform(inv(M0),B)/4-C;assert radius>0 and C>0
    mask=0
    for k,p in enumerate(P):
       z=C+dot(B,p)+qform(M0,p);assert z!=0
       if z<0:mask|=1<<k
    assert mask==(1<<i)|(1<<j);checked+=1
 # Each anchor pair using its own tiny-axis shape; all same precomputed epsilon.
 for i,p in enumerate(P):
    c=mul(p,F(1,2));R=qform(Q[i],c)
    power=lambda v:qform(Q[i],add(v,mul(c,-1)))
    assert power(p)==power((F(0),F(0)))==R>0
    sl=[power(v)-R for j,v in enumerate(P) if j!=i];assert min(sl)>0
    R+=min(sl)/2;assert all(power(v)>R for j,v in enumerate(P) if i!=j)
    assert power(p)<R and power((F(0),F(0)))<R;anchor+=1
 print('actual stock',n+1,'nonanchor pair traces',checked,'circle suffix pairs',circle,'palette size',n-3,'anchor pairs strict own-axis',anchor,'all-pair size',n)
