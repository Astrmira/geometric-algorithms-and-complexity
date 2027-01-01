from fractions import Fraction as F
from math import prod,ceil
from itertools import product
import random,json

def sbase(p,B):
 h=F(p+3,2);s=2
 while h**s<4*(p+3)*(B+1):s+=1
 return s
def arithmetic():
 checks=0
 for p,B in product((2,3,4,6,10,100),(1,2,3,8,20,100,10**4,10**7)):
  h=F(p+3,2);s=sbase(p,B);assert h**s>=4*(p+3)*(B+1)
  assert h**s-2**s>=B;checks+=1
  for d in range(s,s+9):
   c=F(1,2**s*(p+1)**(d-s))
   for t in range(3,12):
    assert c*(t+p)**d-B>=t
    if d==s:assert c*((t+p)**d-(t+1)**d)>=B
    checks+=1
   if d==s:continue
   assert c*p*(p+3)**(d-1)>=B
   assert c*(p+3)**(d-1)>=B
   assert c*(p+3)**d>=2*B
   for l in (1,2):assert c*(l+p)>=F(1,2**s*(p+1)**(d-s-1))
   checks+=5
 return checks

def guards(g,S,w):
 m=len(g)-max(S);A=[sum(a*g[i+s]for a,s in zip(w,S))for i in range(m)]
 y=F(0);V=[]
 for a in A:V.append((y,y+a));y+=a
 return V
def pack(V):
 E=[]
 for u in product(*(range(len(v))for v in V)):
  E.append((sum(v[i][0]for v,i in zip(V,u)),sum(v[i][1]for v,i in zip(V,u)),u))
 E.sort(key=lambda x:x[1]);P=[];end=None
 for a,b,u in E:
  if end is None or a>=end:P.append((a,b,u));end=b
 return P
def projection():
 rng=random.Random(77934);boxes=windows=0
 for S,d in product(((0,1),(0,1,4,5),(0,1,2,6,7,8)),(2,3,4)):
  w=[F(1,len(S))]*len(S)
  for trial in range(40):
   V=[];j=rng.randrange(d)
   for h in range(d):
    m=2 if j==h else rng.randrange(2,7)
    g=[F(rng.randrange(1,20),rng.randrange(1,8))for _ in range(m+max(S))]
    V.append(guards(g,S,w))
   P=pack(V);x=V[j][0][1];assert x==V[j][1][0]
   E=[]
   for a,b,u in P:
    l=x+sum(v[i][0]for h,(v,i)in enumerate(zip(V,u))if h!=j)
    r=x+sum(v[i][1]for h,(v,i)in enumerate(zip(V,u))if h!=j)
    assert a<=l<r<=b
    E.append((l,r,u[:j]+u[j+1:]));windows+=1
   assert len({u for l,r,u in E})==len(E)
   E.sort();assert all(E[i][1]<=E[i+1][0]for i in range(len(E)-1))
   boxes+=1
 return dict(two_coordinate_projection_boxes=boxes,shortened_windows=windows)

def clip():
 tests=multi=0
 for S in ((0,1),(0,1,4,5),(0,1,2,6,7,8),(0,1,2,6,7,8,9),(0,1,5,6,10,11)):
  p=min(len(l)for l in support_runs(S))
  for m in range(3,40):
   for t in range(max(S)+m):
    T={t-u for u in S if 0<=t-u<m}
    if not T:continue
    Z=support_runs(sorted(set(range(m))-T))
    if len(Z)>=2:
     assert len(T)>=p*(len(Z)-1)
     assert sum(len(z)+p for z in Z)<=m+p
     multi+=1
    tests+=1
 return dict(clipped_support_controls=tests,multiple_component_cuts=multi)
def support_runs(A):
 R=[]
 for a in A:
  if R and R[-1][-1]+1==a:R[-1].append(a)
  else:R.append([a])
 return R

def finite():
 rng=random.Random(6122);stocks=packed=negative=0
 for S in ((0,1),(0,1,2),(0,1,4,5),(0,1,2,5,6,7),(0,1,2,6,7,8,9)):
  p=min(len(z)for z in support_runs(S))
  for trial in range(8):
   W=[rng.randrange(1,4)for s in S];w=[F(a,sum(W))for a in W];B=ceil(1/min(w))-1;s=sbase(p,B)
   for d in (s,s+1):
    V=[];M=[]
    for j in range(d):
     m=3 if d>=7 else rng.choice((3,3,4));M.append(m)
     g=[F(rng.randrange(1,11),rng.randrange(1,5))for _ in range(m+max(S))]
     V.append(guards(g,S,w))
    P=pack(V);stocks+=1;packed+=len(P)
    assert len(P)<=F(prod(m+p for m in M),2**s*(p+1)**(d-s))-B
    R=[[sum(u[j]==i for a,b,u in P)for i in range(m)]for j,m in enumerate(M)]
    anyneg=False
    for j,r in enumerate(R):
     for t in range(len(r)+max(S)):
      ix=[t-u for u in S if 0<=t-u<len(r)]
      if not ix:continue
      z=sum(w[S.index(t-i)]*(r[i]-1)for i in ix)
      if z<0:
       assert sum(r[i]for i in ix)<=B;anyneg=True
    if anyneg:negative+=1
    else:assert all(a==1 for r in R for a in r)
 return dict(actual_stock_boxes=stocks,actual_packed_requests=packed,negative_coefficient_boxes=negative)
def check():return dict(padded_arithmetic=arithmetic(),projection=projection(),support=clip(),physical=finite())
if __name__=='__main__':print(json.dumps(check(),sort_keys=True))
