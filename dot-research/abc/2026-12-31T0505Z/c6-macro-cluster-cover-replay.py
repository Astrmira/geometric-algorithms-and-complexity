from fractions import Fraction as F
from itertools import combinations
from math import lcm
import json
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(A):
 A=[list(a)for a in A];n=len(A);sg=1;prev=1
 for k in range(n-1):
  j=next((i for i in range(k,n)if A[i][k]),None)
  if j is None:return 0
  if j!=k:A[k],A[j]=A[j],A[k];sg=-sg
  p=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    x=p*A[i][j]-A[i][k]*A[k][j];assert x%prev==0;A[i][j]=x//prev
   A[i][k]=0
  prev=p
 return sg*A[-1][-1]

from itertools import product
Z=(F(0),)*4;E=[tuple(F(i==j)for i in range(4))for j in range(4)]
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def scale(a,b):return tuple(a*x for x in b)
def circle(c,r,a,b):
 c=tuple(map(F,c));r=F(r);a=tuple(map(F,a));b=tuple(map(F,b))
 assert dot(a,a)==dot(b,b)==1 and dot(a,b)==dot(c,a)==dot(c,b)==0 and dot(c,c)+r*r==1
 return c,r,a,b
def points(C,T):
 c,r,a,b=C
 for t in T:
  if t is None:x,y=-1,0
  else:t=F(t);x=(1-t*t)/(1+t*t);y=2*t/(1+t*t)
  p=add(c,scale(r,add(scale(x,a),scale(y,b))));assert dot(p,p)==1
  yield p
def row(p):
 q=(F(1),)+tuple(p);D=lcm(*(x.denominator for x in q));return tuple(int(x*D)for x in q)
def cof(A):
 d=len(A[0]);return tuple((-1)**j*det([r[:j]+r[j+1:]for r in A])for j in range(d))
def faces(P):
 R=[row(p)for p in P];d=len(P[0]);n=len(R);out={};signs=0
 for I in combinations(range(n),d):
  v=cof([R[i]for i in I])
  if not any(v):continue
  z=[dot(v,r)for r in R];signs+=n
  p=any(x>0 for x in z);m=any(x<0 for x in z)
  if p!=m:
   f=frozenset(i for i,x in enumerate(z)if x==0)
   out[f]=v if not p else tuple(-x for x in v)
 assert out
 return out,signs

def phi(p):
 s=dot(p,p);return tuple(2*x/(1+s)for x in p)+((s-1)/(s+1),)
def macro(m):
 return [phi((t,t*t,t*t*t))for t in (F(i,m+1)for i in range(1,m+1))]
def det3(A):return dot(A[0],cross(A[1],A[2]))
def macros(P):
 d={};sigma=None;gamma=None
 for I in combinations(range(len(P)),4):
  A=[sub(P[j],P[I[0]])for j in I[1:]]
  G=[tuple(dot(a,b)for b in A)for a in A];s=det3(G);assert s>0
  v=tuple((-1)**j*det3([a[:j]+a[j+1:]for a in A])for j in range(4));assert any(v)
  sigma0=min(F(1),s)/6;sigma=sigma0 if sigma is None else min(sigma,sigma0)
  g=[]
  for k in (1,-1):
   h=max(k*dot(v,sub(p,P[I[0]]))for p in P);assert h>=0
   g.append(h)
   if h>0:
    gg=h/sum(abs(x)for x in v);gamma=gg if gamma is None else min(gamma,gg)
  d[I]=(v,g)
 return d,sigma,gamma
def frame(p):
 w=sub(E[3],p);n=dot(w,w);assert n>0
 C=[sub(e,scale(2*dot(e,w)/n,w))for e in E]
 assert C[3]==p
 assert all(dot(C[i],C[j])==(i==j)for i in range(4)for j in range(4))
 return C[:3]
def displaybits(x):return len(str(x.numerator)),x.denominator.bit_length()
def inspect_macro(P,q,octa=False,explicit=False):
 Md,sig,gam=macros(P)
 M,ms=faces(P)if len(P)>=5 else ({},0)
 if M:assert all(len(f)==4 for f in M)
 gap=min(dot(sub(p,s),sub(p,s))for p,s in combinations(P,2))
 tol=min(sig/100,min(1,sig)*(gam if gam is not None else 1)/100,gap/100,F(1,1000))
 t=tol/16
 if explicit:t=F(1,100000)
 a=2*t/(1+t*t);b=(1-t*t)/(1+t*t);eps=2*a
 assert 12*eps<sig/2 and 4*eps<sig/4
 if gam is not None:assert 16*eps/sig+2*eps<gam
 Q=[];idx=[];S0=set();cir=[]
 tops=[]
 for i,p in enumerate(P):
  U=frame(p)
  if explicit:
   us=[E[1],E[2],E[0],(F(2,3),F(1,3),F(-2,3),F(0))]
   u=E[3];v=us[i]
  else:u,v=U[0],U[1]
  w=add(scale(a,p),scale(b,u));c=sub(p,scale(a,w));C=circle(c,a,w,v);cir.append(C)
  if octa:
   vec=[w,v,U[2]];assert all(dot(v1,v2)==(i1==i2)for i1,v1 in enumerate(vec)for i2,v2 in enumerate(vec))
   pp=[add(c,scale(k*a,e))for e in vec for k in (1,-1)];keep={0,1}
  else:
   T=[F(-2),F(-1),F(0),F(1),F(2)]if q==5 else [F(-2),F(-1),F(0),F(1),F(2),None]if q==6 else [F(-1),F(0),F(1)]
   if q==8:T=[F(-3),F(-2),F(-1),F(0),F(1),F(2),F(3),None]
   pp=list(points(C,T));j=T.index(0);keep=set(range(j%2,q,2))
   if q%2 and 0 in keep and q-1 in keep:keep.remove(q-1)
  for j,x in enumerate(pp):
   assert dot(x,x)==1 and dot(sub(x,p),sub(x,p))<=eps*eps
   if j in keep:S0.add(len(Q))
   if x==p:tops.append(len(Q))
   Q.append(x);idx.append(i)
 assert len(set(Q))==len(Q)
 if explicit:
  assert len(P)==4 and a<F(1,1000) and min(dot(sub(p,s),sub(p,s))for p,s in combinations(P,2))>1
  import sympy as S
  def matrix(A):return S.Matrix([[S.Rational(x.numerator,x.denominator)for x in r]for r in A])
  for C,D in combinations(cir,2):assert matrix([C[2],C[3],D[2],D[3]]).det()!=0
  m=matrix([sub(p,P[0])[:3]for p in P[1:]]);assert max(sum(abs(x)for x in row)for row in m.inv().tolist())==S.Rational(11,8)
  assert len(tops)==4
 FQ,signs=faces(Q);used={};crossfaces=0
 for f,v in FQ.items():
  groups=sorted(set(idx[i]for i in f))
  if len(groups)>=4:
   crossfaces+=1
   for I in combinations(groups,4):
    w,g=Md[I];s=dot(v[1:],w);assert s!=0;k=0 if s>0 else 1
    assert g[k]==0
    key=(I,k);assert key not in used or used[key]==f;used[key]=f
 assert crossfaces<=len(M) if M else crossfaces<=2
 parity=[f for f in FQ if f<=S0];assert all(len({idx[i]for i in f})==len(f)for f in parity)
 D={min(f)for f in parity};Tset=S0-D;assert all(not f<=Tset for f in FQ)
 if explicit:assert frozenset(tops)in FQ and frozenset(tops)<=S0
 return dict(m=len(P),q=(6 if octa else q),octa=octa,explicit=explicit,n=len(Q),macro_facets=len(M),actual_facets=len(FQ),nonsimplicial=sum(len(f)>4 for f in FQ),macro_signs=ms,actual_signs=signs,four_group_facets=crossfaces,normal_keys=len(used),parity=len(S0),deletions=len(D),final_independent=len(Tset),sigma_denominator_bits=sig.denominator.bit_length(),epsilon_denominator_bits=eps.denominator.bit_length())
B=[]
for m,q in [(5,5),(6,3),(8,3),(10,3)]:
 B.append(inspect_macro(macro(m),q))
B.append(inspect_macro(macro(5),6,True))
P=[E[0],E[1],E[2],(F(-1,3),F(-2,3),F(-2,3),F(0))]
for q in (5,6,8):B.append(inspect_macro(P,q,explicit=True))
print(json.dumps(dict(banks=B,total_actual_signs=sum(x["actual_signs"]for x in B),total_macro_signs=sum(x["macro_signs"]for x in B),total_actual_facets=sum(x["actual_facets"]for x in B),total_nonsimplicial=sum(x["nonsimplicial"]for x in B)),separators=(',',':')))
