from fractions import Fraction as F
from itertools import combinations
import json,sys
def tfrom(d):
 T=[F(0)]
 for x in d:T.append(T[-1]+F(x))
 return T
def windows(A,B):
 a=[A[i]+A[i+1]for i in range(len(A)-1)];b=[B[i]+B[i+1]for i in range(len(B)-1)]
 return [(a[i-1]+b[j-1],a[i]+b[j],i,j)for i in range(1,len(A)-1)for j in range(1,len(B)-1)]
def greedy(V):
 P=[];end=None
 for l,u,i,j in sorted(V,key=lambda z:(z[1],z[0],z[2],z[3])):
  if end is None or l>=end:P.append((l,u,i,j));end=u
 assert all(a[1]<=b[0]for a,b in zip(P,P[1:]))
 return P
def qval(Q,x):return sum(x[i]*Q[i][j]*x[j]for i in range(2)for j in range(2))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def pair(P,Q,i,j):
 p,q=P[i],P[j];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));L=[];U=[]
 for k,x in enumerate(P):
  if k in(i,j):continue
  X=tuple(a-b for a,b in zip(x,m));y=det(u,X);assert y
  z=(qval(Q,u)-qval(Q,X))/y;(L if y>0 else U).append(z)
 return not L or not U or max(L)<min(U)

def check(d):
 out=[]
 for D in d['cases']:
  m=D['m'];r=D['types'];k=3*m
  # Use hierarchy with all within-triple gaps shrinking and intertriple gaps growing.
  # For any type j<l, delta_l<delta_j and 2 R_l>4 max span(B).
  delta=[F(1,10**(3*(j+1)))for j in range(r)]
  R=[F((100*k)**(j+1))for j in range(r)]
  A=[]
  for j in range(r):
   P=[]
   for a in range(m):
    c=a*R[j];P.extend([c,c+delta[j],c+2*delta[j]])
   A.append(P)
  K=m*((k-1)//2)
  controls=kernel=0
  for j,l in combinations(range(r),2):
   assert delta[l]<delta[j] and 2*R[l]>4*A[j][-1]+4*delta[l]
   V=windows(A[l],A[j]);S=[]
   for a in range(m):
    i=3*a+1
    for b in range(1,k-1,2):
     z=[v for v in V if v[2:]==(i,b)];assert len(z)==1;S+=z
   S.sort();assert len(S)==K and all(x[1]<y[0]for x,y in zip(S,S[1:]))
   kernel+=len(S)
  # Put one actual occurrence of each type at distinct Sidon centers.
  L=10*(1+max(P[-1]for P in A));T=[];S=[]
  for j,P in enumerate(A):T.extend(x+L*2**j for x in P)
  for j,l in combinations(range(r),2):
   for a in range(m):
    for b in range(1,k-1,2):
     p=j*k+b;q=l*k+3*a+1
     lo=T[p-1]+T[p]+T[q-1]+T[q];hi=T[p]+T[p+1]+T[q]+T[q+1];S.append((lo,hi,p,q))
  S.sort();assert len(S)==kernel and all(a[1]<b[0]for a,b in zip(S,S[1:]))
  for lo,hi,i,j in S:
   p,q=T[i],T[j];z=(lo+hi)/2;AA=1+z*z/4
   assert AA-z*z/4==1
   def f(t):return AA-z*(p+q+t)+t*t+t*(p+q)+p*p+p*q+q*q
   L0=max(f(t)for t in T[i+1:j]);U0=min(f(t)for t in T[:i]+T[j+1:]);assert L0<U0
   c=(L0+U0)/2
   for a,t in enumerate(T):
    if a in(i,j):continue
    assert (t-p)*(t-q)*(f(t)-c)>0;controls+=1
  floor=F((r-1)*K,2*r*k*k)
  out.append({'m':m,'types':r,'sites_per_type':k,'strict_cross_pack':K,'actual_sites':len(T),'all_distinct_type_pairs':r*(r-1)//2,'distinct_type_requests':kernel,'physical_outsiders':controls,'finite_mixture_lower':str(floor)})
 return {'cases':out,'asymptotic_lower':'1/12'}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('stocks.json').read_text())),sort_keys=True))
