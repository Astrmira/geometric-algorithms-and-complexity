from fractions import Fraction as F
from itertools import combinations
import json,sys
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def qval(Q,x):return sum(x[i]*Q[i][j]*x[j]for i in range(2)for j in range(2))
def gp(P):return len(set(P))==len(P) and all(det(sub(q,p),sub(r,p))!=0 for p,q,r in combinations(P,3))
def pair(P,Q,i,j,strict=True):
 p,q=P[i],P[j];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));L=[];U=[]
 for k,x in enumerate(P):
  if k in (i,j):continue
  X=sub(x,m);y=det(u,X);assert y!=0
  z=(qval(Q,u)-qval(Q,X))/y;(L if y>0 else U).append(z)
 if not L or not U:return True
 return max(L)<min(U)if strict else max(L)<=min(U)
def interval(T,i,j,kind):
 n=len(T)
 if j==i+1 or(i,j)==(0,n-1):return None
 p,q=T[i],T[j]
 if kind=='parabola':
  lo=None if i==0 else p+q+T[i-1]+T[j-1]
  hi=None if j==n-1 else p+q+T[i+1]+T[j+1]
 else:
  lo=F(0)if i==0 else p*q*T[i-1]*T[j-1]
  hi=None if j==n-1 else p*q*T[i+1]*T[j+1]
 return lo,hi
def contains(J,x):
 return J is None or (J[0]is None or J[0]<x)and(J[1]is None or x<J[1])
def greedy(J,kind):
 # Candidate construction and exact maximum disjoint open-interval packing.
 E=[(e,v)for e,v in J.items()if v is not None];finite=sorted(set(t for e,(l,u)in E for t in(l,u)if t is not None))
 def order(x):return (x[1][1]is None,x[1][1]or 0)
 hits=[];packed=[];prev=None
 for e,(l,u)in sorted(E,key=order):
  if hits and (l is None or l<hits[-1])and(u is None or hits[-1]<u):continue
  if u is None:
   x=max(finite+[F(0)])+1
  else:
   lo=max([z for z in finite if z<u],default=(u-1 if kind=='parabola'else u/2))
   x=(lo+u)/2
  assert l is None or l<x
  # All previously chosen intervals disjoint: current lower >= previous right.
  if packed:
   old=J[packed[-1]][1];assert old is not None and l is not None and l>=old
  hits.append(x);packed.append(e)
 assert all(any(contains(v,x)for x in hits)for e,v in E)
 return hits,packed
def Qfor(x,kind):
 return [[1+x*x/4,-x/2],[-x/2,F(1)]]if kind=='parabola'else [[F(1),F(0)],[F(0),x]]
def check(d):
 kind=d['kind'];T=list(map(F,d['t']));n=len(T);assert T==sorted(set(T))and n>=4
 if kind=='hyperbola':assert T[0]>0
 P=[(t,t*t if kind=='parabola'else 1/t)for t in T];assert gp(P)
 J={e:interval(T,*e,kind)for e in combinations(range(n),2)}
 # skip-one open intervals exactly contiguous and disjoint.
 S=[J[i,i+2]for i in range(n-2)]
 assert all(a[1]==b[0]for a,b in zip(S,S[1:]))
 U,W=greedy(J,kind);assert len(U)==len(W)and len(U)>=n-2
 if d.get('sharp'):assert len(U)==n-2
 if d.get('sidon'):
  M=list(range(1,n,3));V=[J[i,j]for i,j in combinations(M,2)];V.sort();assert all(a[1]<=b[0]for a,b in zip(V,V[1:]));assert len(U)>=len(V)
 F0=sorted(set(t for e,v in J.items()if v is not None for t in v if t is not None))
 # At every finite endpoint and representative gap: exact strict physical predicate, incl equality.
 # Small banks full endpoint sweep; larger banks test a deterministic evenly spaced subset.
 samples=F0+[(a+b)/2 for a,b in zip(F0,F0[1:])]+U
 if F0:
  samples.extend([F0[-1]+1,(F0[0]-1 if kind=='parabola'else (F0[1]/2 if F0[0]==0 else F0[0]/2))])
 samples=sorted(set(x for x in samples if kind=='parabola'or x>0))
 if len(samples)>60:samples=sorted(set(samples[i*(len(samples)-1)//59]for i in range(60))|set(U))
 checks=0
 for x in samples:
  Q=Qfor(x,kind);assert Q[0][0]>0 and det(Q[0],Q[1])>0
  for e,v in J.items():assert pair(P,Q,*e)==contains(v,x),('mismatch',d['name'],e,x,v);checks+=1
 covered={e for x in U for e in J if pair(P,Qfor(x,kind),*e)};assert len(covered)==len(J)
 collapse=0
 if kind=='parabola' and d.get('collapse'):
  for tau in map(F,['1/100','1/10000','1/1000000']):
   V=[(t,tau*t*t)for t in T]
   for x in U:
    Q=[[1+x*x*tau*tau/4,-x*tau/2],[-x*tau/2,F(1)]]
    assert det(Q[0],Q[1])==1
    for e,v in J.items():assert pair(V,Q,*e)==contains(v,x);collapse+=1
 return {'name':d['name'],'n':n,'palette':len(U),'pack':len(W),'window_checks':checks,'collapse_checks':collapse,'covered_pairs':len(J),'metrics':[str(x)for x in U]}

B=[]
def add(name,kind,T,sharp=False,collapse=False):
 B.append({'name':name,'kind':kind,'t':[str(x)for x in T],'sharp':sharp,'collapse':collapse})
for n in [4,5,6,8,10,14,20]:
 add('parabola-grid-'+str(n),'parabola',list(range(n)),True,n<=10)
 add('hyperbola-geom-'+str(n),'hyperbola',[2**i for i in range(n)],True)
import random
rng=random.Random(20270101)
for n in [9,13,19]:
 T=sorted(rng.sample(range(1,2000),n));add('parabola-irreg-'+str(n),'parabola',T,False,n==9);add('hyperbola-irreg-'+str(n),'hyperbola',[F(t,100)for t in T])
for d in B:
 z=check(d);print('CHECK',json.dumps(z,separators=(',',':')),flush=True);print('STOCK',json.dumps(d,separators=(',',':')),flush=True)

B=[]
for m in [4,6,8]:
 T=[F(2**j)+F(k,100)for j in range(1,m+1)for k in(-1,0,1)]
 B.append({'name':'parabola-sidon-'+str(3*m),'kind':'parabola','t':[str(x)for x in T],'sidon':True})
for m in [3,5]:
 T=[F(2**(2**j))*k for j in range(1,m+1)for k in(F(100,101),F(1),F(101,100))]
 B.append({'name':'hyperbola-sidon-'+str(3*m),'kind':'hyperbola','t':[str(x)for x in T],'sidon':True})
for d in B:
 z=check(d);print('CHECK',json.dumps(z,separators=(',',':')),flush=True);print('STOCK',json.dumps(d,separators=(',',':')),flush=True)
