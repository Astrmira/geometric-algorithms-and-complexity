from fractions import Fraction as F
import itertools,math
def chambers(n,order,z):
 f=(1<<n)-1;S=[];m=z
 for k in order:S.append(m);m^=1<<k
 return S+[m^f for m in S]
def good(n,S):
 f=(1<<n)-1
 for i in range(n):
    I=f^((1<<i)-1)
    if not any(m&I==1<<i for m in S):return False
    for j in range(i+1,n):
       I=((1<<(j-i+1))-1)<<i;H=(1<<i)|(1<<j)
       if not any(m&I==H for m in S):return False
 return True
for n in (3,4):
 tot=ok=0
 for p in itertools.permutations(range(1,n)):
    for z in range(0,1<<n,2):tot+=1;ok+=good(n,chambers(n,(0,)+p,z))
 assert (tot,ok)==((8,4) if n==3 else (48,0));print('angular pair plus suffix singleton n',n,'cases',tot,'successful',ok)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def mul(a,z):return tuple(z*x for x in a)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def qform(Q,v):return sum(v[i]*Q[i][j]*v[j] for i in range(2) for j in range(2))
def metric(d,epsilon):
 v=(-d[1],d[0]);n=dot(d,d)
 return [[(epsilon*d[i]*d[j]+v[i]*v[j])/n for j in range(2)] for i in range(2)]
def inv(Q):
 d=Q[0][0]*Q[1][1]-Q[0][1]**2;assert d>0 and Q[0][0]>0
 return [[Q[1][1]/d,-Q[0][1]/d],[-Q[1][0]/d,Q[0][0]/d]]
def gp(a,b):
 t=det(a,b);assert t
 return F(a[1]-b[1],t),F(b[0]-a[0],t)
for n in (5,6,8,12,20):
 k=n-3;S=[(F(1),F(t)) for t in (1,3,2)]
 W={(0,1):(F(-4),F(1)),(1,2):(F(-4),F(1)),(0,2):(F(-5,2),F(1))}
 V=[(F(-3,2),F(1)),(F(5,2),F(-1)),(F(-3),F(1))]
 delta=F(1,100);E=[(delta,F(1)),(delta,F(-1))]+[(F(1),F(10+i)) for i in range(k-2)]
 D=E+S;assert all(d[0]>0 for d in D) and all(det(a,b) for a,b in itertools.combinations(D,2))
 for (i,j),g in W.items():assert dot(g,S[i])<0 and dot(g,S[j])<0 and all(dot(g,S[h])>0 for h in range(i+1,j))
 for i,g in enumerate(V):assert dot(g,S[i])<0 and all(dot(g,v)>0 for v in S[i+1:])
 assert all(dot(g,E[0])*dot(g,E[1])<0 for g in list(W.values())+V)
 delta0=min(abs(det(a,b)) for a,b in itertools.combinations(D,2));M=max(sum(abs(x) for x in d) for d in D)+1;eta=delta0/(4*M)
 C=M+M**3/eta**2;C2=M+4*M**3/eta**2;s=F(1,10**10)
 while s**4*M*M>eta*eta/2 or s*s*max(C,C2)>=delta0/(2*M):s/=10
 rho=[s**(2*(i+1)) for i in range(n)];P=[mul(d,t) for d,t in zip(D,rho)];epsilon=s**(4*n+4);Q=[metric(d,epsilon) for d in E]
 checked=earlyanchor=suffixanchor=reserved=0
 for i,j in itertools.combinations(range(n),2):
    if i<k:g=gp(D[i],D[j]);assert dot(g,D[i])==dot(g,D[j])==-1;qi=i;a=j
    else:
       g=W[i-k,j-k];qi=next(z for z,e in enumerate(E[:2]) if dot(g,e)>0);a=i;reserved+=1
    B=mul(g,s**(2*(a+1)-1));C=s**(2*(a+1)+2*(j+1));M0=Q[qi]
    assert qform(inv(M0),B)/4-C>0 and C>0
    power=[C+dot(B,p)+qform(M0,p) for p in P];assert all(power)
    assert sum((z<0)<<h for h,z in enumerate(power))==((1<<i)|(1<<j));checked+=1
 for i,p in enumerate(P):
    if i<k:
       c=mul(p,F(1,2));M0=Q[i];power=lambda v:qform(M0,add(v,mul(c,-1)))
       R=power(p);assert power((F(0),F(0)))==R>0
       eps=min(power(v)-R for h,v in enumerate(P) if h!=i)/2;assert eps>0
       assert power(p)<R+eps and all(power(v)>R+eps for h,v in enumerate(P) if h!=i);earlyanchor+=1
    else:
       g=V[i-k];qi=next(z for z,e in enumerate(E[:2]) if dot(g,e)>0);M0=Q[qi]
       B=mul(g,s**(2*(i+1)-1));C=-s**(4*n+4);assert C<0 and qform(inv(M0),B)/4-C>0
       power=[C+dot(B,v)+qform(M0,v) for v in P];assert all(power)
       assert sum((z<0)<<h for h,z in enumerate(power))==1<<i;suffixanchor+=1
 assert checked+earlyanchor+suffixanchor==math.comb(n+1,2)
 print('full stock',n+1,'exact min metric count',k,'all pairs',checked+earlyanchor+suffixanchor,'nonanchor',checked,'reserved existing axes',reserved,'anchor early/suffix',earlyanchor,suffixanchor,'s',s)
