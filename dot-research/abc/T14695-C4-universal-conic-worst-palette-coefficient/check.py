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

def zprod(*P):
 a,b=F(1),F(0)
 for x,y in P:a,b=a*x-b*y,a*y+b*x
 assert a>0 and b>0
 return a,b
def circle(r):return (1-r*r)/(1+r*r),2*r/(1+r*r)
def check(d):
 A=tfrom(d['A_gaps']);B=tfrom(d['B_gaps']);k=len(A);V={(i,j):greedy(windows(Q,R))for i,Q in enumerate((A,B))for j,R in enumerate((A,B))}
 L=F(d['separation']);out=[]
 for m in d['m']:
  T=[];types=[i%2 for i in range(2*m)];S=[]
  for i,j in enumerate(types):T.extend(t+L*2**i for t in (A,B)[j])
  for i,j in combinations(range(2*m),2):
   for l,u,a,b in V[types[i],types[j]]:
    p=i*k+a;q=j*k+b;lo=T[p-1]+T[p]+T[q-1]+T[q];hi=T[p]+T[p+1]+T[q]+T[q+1];S.append((lo,hi,p,q))
  S.sort();assert len(S)==22*m*m-9*m
  eps=F(1,10**6)/T[-1];P=[circle(t*eps)for t in T]
  assert all(x*x+y*y==1 and x>0 and y>0 for x,y in P)
  E=[]
  for _,__,p,q in S:
   l=zprod(P[p-1],P[p],P[q-1],P[q]);u=zprod(P[p],P[p+1],P[q],P[q+1]);assert det(l,u)>0
   if E:assert det(E[-1][1],l)>=0,(m,p,q)
   E.append((l,u))
   # (1-r^2,2r) has phase twice the metric-vector phase (1,r).
   lo=F(0);hi=F(1,100)
   for z in range(200):
    r=(lo+hi)/2;w=(1-r*r,2*r)
    if det(l,w)<=0:lo=r
    elif det(w,u)<=0:hi=r
    else:break
   else:raise AssertionError('bisection')
   X=F(1,2);Y=r/2;Q=((1+X,Y),(Y,1-X));assert det(Q[0],Q[1])>0 and pair(P,Q,p,q),(m,p,q)
  out.append({'n':len(P),'packing':len(E),'all_outsiders':len(E)*(len(P)-2)})
 return {'circle_cases':out,'asymptotic_lower':str(F(11,162))}

if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('motifs.json').read_text())),sort_keys=True))
