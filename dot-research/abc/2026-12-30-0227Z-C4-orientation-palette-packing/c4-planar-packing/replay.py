
from fractions import Fraction as F
from itertools import combinations as Cmb
import random,math
a,b=F(1),F(2);eps=F(1,10000);rho=F(1,400);eta=F(1,40000);T=1+eta
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,t):return tuple(x*t for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def Q(s):return (a+(b-a)/(1+s*s),(b-a)*s/(1+s*s),a+(b-a)*s*s/(1+s*s))
def L(s):return b,(b-a)*s,a
def mv(Q,p):A,B,C=Q;x,y=p;return A*x+B*y,B*x+C*y
def quad(Q,p):return dot(p,mv(Q,p))
def circ(P,I,Q):
 if len(I)==2:
    p,q=(P[i] for i in I);c=mul(add(p,q),F(1,2));lam=(F(1,2),F(1,2))
 else:
    p,q,r=(P[i] for i in I);d,e=sub(q,p),sub(r,p);D=det(d,e)
    if not D:return None
    z,w=(quad(Q,q)-quad(Q,p))/2,(quad(Q,r)-quad(Q,p))/2
    B=((z*e[1]-w*d[1])/D,(w*d[0]-z*e[0])/D)
    A,M,C=Q;D0=A*C-M*M;assert D0>0
    c=((C*B[0]-M*B[1])/D0,(A*B[1]-M*B[0])/D0)
    v=sub(c,p);u=det(v,e)/D;t=det(d,v)/D;lam=(1-u-t,u,t)
    if min(lam)<0:return None
 R=quad(Q,sub(P[I[0]],c))
 if any(quad(Q,sub(p,c))>R for p in P):return None
 assert sum(lam)==1 and all(quad(Q,sub(P[i],c))==R for i in I)
 mean=tuple(sum(l*P[i][k] for i,l in zip(I,lam)) for k in range(2))
 assert mean==c
 cov=tuple(sum(l*sub(P[i],c)[j]*sub(P[i],c)[k] for i,l in zip(I,lam)) for j,k in [(0,0),(0,1),(1,1)])
 return R,I,lam,cov
def val(Q,C):
 return Q[0]*C[0]+2*Q[1]*C[1]+Q[2]*C[2]
def support(P,Q):
 candidates=[z for k in (2,3) for I in Cmb(range(len(P)),k) if (z:=circ(P,I,Q)) is not None]
 assert candidates
 v=min(candidates,key=lambda z:z[0]);assert val(Q,v[3])==v[0]
 return v
def check(P,S):
 assert max(dot(sub(p,q),sub(p,q)) for p,q in Cmb(P,2))<=4/a
 bad=[s for s in S if support(P,Q(s))[0]>(1+eps)**2]
 if not bad:return None
 forms=[support(P,L(s)) for s in bad]
 for s,(r,I,lam,cov) in zip(bad,forms):
    assert abs(val(Q(s),cov)-r)<=eta and r>T
 chosen=None
 for k in (1,2):
    for I in Cmb(range(len(forms)),k):
       if all(max(val(L(s),forms[i][3]) for i in I)>T for s in bad):
          chosen=I;break
    if chosen is not None:break
 assert chosen is not None
 ids=set(j for i in chosen for j in forms[i][1]);assert len(ids)<=6
 for s in bad:
    assert max(val(Q(s),forms[i][3]) for i in chosen)>1
    assert all(abs(val(Q(s),forms[i][3])-val(L(s),forms[i][3]))<=eta for i in chosen)
 return len(bad),len(chosen),len(ids),sum(len(z[1])==3 for z in forms)
# A symmetric stock with opposite pair exposures on the two sides.
P=[(F(s,2),F(t*707,1000)) for s,t in [(1,1),(-1,-1),(1,-1),(-1,1)]]
S=[F(s,4000) for s in range(-10,11) if 5<=abs(s)<=10]
r=check(P,S);assert r[0]==len(S) and r[1]==2 and r[2]==4
assert support(P[:2],Q(F(-1,400)))[0]<1 and support(P[2:],Q(F(1,400)))[0]<1
print("two-sided four actual sites",r,"opposite-pair strict fitting at far opposite slopes")
rng=random.Random(20261230);banks=0;badn=0;one=two=trip=0;tot=0
S=[F(s,4000) for s in range(-10,11,2)]
for k in range(100):
 while True:
    P0=list(dict.fromkeys((rng.randint(-10,10),rng.randint(-10,10)) for _ in range(6)))
    if len(P0)>=4 and any(det(sub(P0[j],P0[i]),sub(P0[l],P0[i])) for i,j,l in Cmb(range(len(P0)),3)):break
 P0=[tuple(map(F,p)) for p in P0];v=support(P0,Q(F(0)))[0]
 target=rng.choice([.9995,1.0001,1.0004,1.001,1.005,1.01])
 scale=F(round(10**6*math.sqrt(target/float(v))),10**6);P=[mul(p,scale) for p in P0]
 if max(dot(sub(p,q),sub(p,q)) for p,q in Cmb(P,2))>4:continue
 banks+=1;r=check(P,S)
 if not r:continue
 badn+=1;tot+=r[0];one+=r[1]==1;two+=r[1]==2;trip+=r[3]
print("random rational banks with diameter<=2",banks,"bad-palette banks",badn,"bad actual slopes",tot,"one/two support selections",one,two,"maximizing triple forms",trip)

