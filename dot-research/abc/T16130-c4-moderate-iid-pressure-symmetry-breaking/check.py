from fractions import Fraction as Q
from itertools import product,combinations
from math import comb,prod
import random,json

def geometry():
 rng=random.Random(913865);stocks=windows=pack=checks=0
 for d in range(2,5):
  for k in range(3,8):
   for h in range(40):
    m=k-1;A=Q(rng.randrange(4,60));ep=Q(rng.randrange(1,10),10)
    ds=[Q(rng.randrange(1,10),rng.randrange(1,10))for j in range(d)]
    G=[];X=[];S=[]
    for j in range(d):
     g=[ds[j]]+[ds[j]*(1+(A-1)*Q(rng.randrange(11),10))for _ in range(m-1)]
     rng.shuffle(g);G.append(g);x=[Q(0)]
     for a in g:x.append(x[-1]+a)
     X.append(x);S.append([a<ep*A*ds[j] for a in g])
    V=[]
    for i in product(range(m),repeat=d):
     a=sum(X[j][v]for j,v in enumerate(i));b=sum(X[j][v+1]for j,v in enumerate(i))
     V.append((b,a,i))
    P=[];prev=None
    for b,a,i in sorted(V):
     if prev is None or a>=prev:P.append((a,b,i));prev=b
    N=[sum(s) for s in S];q=[min(Q(v,k),Q(1,2))for v in N]
    good=sum(all(S[j][v]for j,v in enumerate(i))for a,b,i in P)
    B=max(ds)/min(ds);C=A/k**(d-1)
    assert len(P)-good<=d*m*B/ep
    assert good<=k**d*prod(q)
    assert len(P)*sum(ds)<=sum(sum(g)for g in G)<=A*sum(ds[j]*(m-(1-ep)*N[j])for j in range(d))
    assert Q(len(P),k**d)<=C*(1-min(q)+ep)
    checks+=5;stocks+=1;windows+=len(V);pack+=len(P)
 return dict(stocks=stocks,actual_windows=windows,greedy_pack_total=pack,assertions=checks)

def variational():
 rng=random.Random(681923);laws=assertions=0
 for h in range(1400):
  x=Q(rng.randrange(1,50),100);C=x*x/(1-x)
  q=[Q(rng.randrange(51),100)for _ in range(rng.randrange(2,11))]
  w=[rng.randrange(1,20)for _ in q];p=[Q(v,sum(w))for v in w]
  lo=[i for i,v in enumerate(q)if v<=x];hi=[i for i,v in enumerate(q)if v>x]
  mass=sum(p[i]for i in lo);ell=sum(p[i]*(x-q[i])for i in lo)
  DL=2*x*mass*ell-ell**2
  DH=C*sum(p[i]*p[j]*min(q[i]-x,q[j]-x)for i in hi for j in hi)
  F=lambda i,j:min(q[i]*q[j],C*(1-min(q[i],q[j])))
  gain=sum(p[i]*p[j]*(F(i,j)-x*x)for i in lo for j in hi)
  mixcap=sum(p[i]*p[j]*min(C*(x-q[i]),x*(q[j]-x))for i in lo for j in hi)
  aa=C*sum(p[i]*p[j]*min(x-q[i],x-q[j])for i in lo for j in lo)
  bb=x*sum(p[i]*p[j]*min(q[i]-x,q[j]-x)for i in hi for j in hi)
  objective=sum(p[i]*p[j]*F(i,j)for i in range(len(q))for j in range(len(q)))
  assert objective==x*x-DL-DH+2*gain
  assert gain<=mixcap and mixcap**2<=aa*bb
  assert aa<=mass*C*ell and bb==x/C*DH and aa*bb<=DL*DH
  assert objective<=x*x
  laws+=1;assertions+=7
 return dict(laws=laws,assertions=assertions)

def examples():
 E=[]
 for d,C,a,b,p,u in [(4,Q(1,80),Q(27,100),Q(23,50),Q(23,50),Q(3053,10000)),(6,Q(1,320),Q(27,100),Q(49,100),Q(3,10),Q(3554,10000))]:
  K=[min(a**j*b**(d-j),C*(1-(a if j else b)))for j in range(d+1)]
  obj=sum(comb(d,j)*p**j*(1-p)**(d-j)*K[j]for j in range(d+1))
  assert obj>u**d>C*(1-u)
  E.append(dict(d=d,C=str(C),objective=str(obj),homogeneous_upper=str(u**d),strict_gap=str(obj-u**d)))
 rates=[]
 for d in range(4,121):
  p=Q(1,d);value=sum(comb(d,j)*p**j*(1-p)**(d-j)*max(Q(j,3),1-Q(j>0,3))for j in range(d+1))
  assert value==Q(1,3)+(Q(4,3)-p)*(1-p)**(d-1)<Q(d,d+1)
  rates.append([d,str(Q(d,d+1)-value)])
 return dict(finite_examples=E,derivative_arity_checks=len(rates),d4_gap=rates[0][1])

def derivative():
 rng=random.Random(779);n=0
 for d in range(2,11):
  for i in range(150):
   ep=Q(rng.randrange(1,100),100);z=[Q(rng.randrange(101),100)/ep for _ in range(d)]
   def f(v):return max((1-prod(1-ep*x for x in v))/ep,1-(1-ep)*max(v))
   w=[min(x,1)for x in z];assert f(w)<=f(z)
   # Product expansion bounds: 0<=S−(1−prod)/ep<=ep*C(d,2) for [0,1].
   loss=sum(w)-(1-prod(1-ep*x for x in w))/ep
   assert 0<=loss<=ep*comb(d,2)
   assert abs(f(w)-max(sum(w),1-max(w)))<=ep*max(1,comb(d,2));n+=1
 return dict(truncation_and_uniform_limits=n,assertions=3*n)

def poisson():
 # Finite exact marked triangular laws, check generating function identity with rational Laplace factor.
 n=0
 for d in range(2,8):
  for U in [Q(1,2),Q(2,3),Q(4,5)]:
   law=[(0,Q(1)-Q(3,2*d)),(1,Q(1,d)),(3,Q(1,2*d))]
   for x in [0,1,2,3]:
    actual=sum(prod(p for z,p in V)*U**sum(z for z,p in V)for V in product(law,repeat=d)if max(z for z,p in V)<=x)
    expected=sum(p*U**z for z,p in law if z<=x)**d
    assert actual==expected;n+=1
 return dict(literal_joint_laplace_max_identities=n)
if __name__=='__main__':print(json.dumps(dict(physical_geometry=geometry(),two_axis=variational(),symmetry=examples(),derivative=derivative(),poisson=poisson()),sort_keys=True))
