from functools import lru_cache
from itertools import combinations
from fractions import Fraction as F
from math import lcm
from pathlib import Path
P=Path(__file__).resolve().parent
# Multiple exact geometric representations. An angular line order is encoded
# by canonical rays 2*i and their opposites 2*i+1.
def cr(a,b):
 x,y=a//2,b//2
 if x==y:return 0
 return (1 if y>x else -1)*(-1 if (a^b)&1 else 1)
def rank(a,n):return a//2+(a%2)*n
def incl(a,b,z,n):return (rank(z,n)-rank(a,n))%(2*n)<=(rank(b,n)-rank(a,n))%(2*n)
def ext(E,n):
 if not E:return(-1,-1)
 if len(E)==1:return(E[0],E[0])
 for a,b in combinations(E,2):
  for u,v in((a,b),(b,a)):
   if cr(u,v)>0 and all(incl(u,v,z,n)for z in E):return u,v
 return None
def add(C,d,n):
 a,b=C
 if a<0:return d,d
 if incl(a,b,d,n):return C
 if cr(d,b)>0 and incl(d,b,a,n):return d,b
 if cr(a,d)>0 and incl(a,d,b,n):return a,d
 return None
def ins(a,p):return a if a<0 or a//2<p else a+2
def inc(C,p):return tuple(ins(a,p)for a in C)
def side(C,f):return C[0]<0 or cr(f,C[0])*cr(f,C[1])>0
def root(h):
 D={}
 for k in range(7):
  for E in combinations(h,k):
   c=ext(E,6)
   if c is not None:D[c]=max(D.get(c,0),k)
 return tuple(sorted(D.items()))
def types():
 Q=[4,5,0,1,2]
 for m in range(1,5):
  for b in range(32):
   if b.bit_count()!=m:continue
   h=[None]*6;a,c=0,m
   for j in range(5):
    if b>>j&1:h[Q[a]]=2*j;a+=1
    else:h[Q[c]]=2*j+1;c+=1
   h[3]=11
   if ext(h,6) is None:yield m,b,tuple(h)
def child(U,p,n):
 D={inc(C,p):k for C,k in U};L=D.copy();R=D.copy();f=2*p
 if any(k==5 and side(C,f)for C,k in D.items()):return None
 for C,k in D.items():
  if not side(C,f):continue
  x,y=add(C,f,n+1),add(C,f+1,n+1);assert x is not None and y is not None
  L[x]=max(L.get(x,0),k+1);R[y]=max(R.get(y,0),k+1)
 return tuple(sorted(L.items())),tuple(sorted(R.items()))
# One fully independent state scan for the original three balanced sectors.
def three_scan():
 seen=set();hist=[0]*25;terminal=[0]*25;edges=[0]*25;witness=None
 def walk(H,U,path):
  nonlocal witness
  key=(H,U)
  if key in seen:return
  seen.add(key);d=len(path);n=d+6;hist[d]+=1;assert d<=24
  if d==9 and witness is None:witness=path
  has=False
  for p in range(n+1):
   if not(p<=H[0]or H[1]<p<=H[2]or H[3]<p<=H[4]):continue
   C=child(U,p,n)
   if C is None:continue
   has=True;edges[d]+=1;H1=tuple(h+(h>=p)for h in H)
   for b,X in enumerate(C):walk(H1,X,path+((p,b),))
  if not has:terminal[d]+=1
 h=(8,1,5,11,2,6);walk(tuple(range(6)),root(h),());return len(seen),hist,edges,terminal,witness
# Actual rational rays with the exact same signed projective angular order.
# Canonical line t uses the rational circle point R(t); H positive or negative
# according to direction id. New line inserted at any strict rational gap.
def circle(t):return((1-t*t)/(1+t*t),2*t/(1+t*t))
def integer_ray(t):
 p,q=t.numerator,t.denominator;return(q*q-p*p,2*p*q)
def physical(tree,h):
 # tree is nested (gap,left,right) or None for leaf. Prefix histories can be
 # realized by independent rational angle insertion along every branch.
 V=[F(i+1,20)for i in range(6)];A=[];records=[]
 def walk(T,U,d,path):
  if T is None:A.append(path);return
  p,L,R=T;assert 0<=p<len(U) # no split after H3 last line
  t=((U[p-1]if p else F(0))+U[p])/2;assert (U[p-1]if p else 0)<t<U[p]
  v=integer_ray(t);W=U[:p]+[t]+U[p:];records.append((d,p,t))
  walk(L,W,d+1,path+[(d,(0,0))]);walk(R,W,d+1,path+[(d,v)])
 walk(tree,V,0,[]);d=max(len(x)for x in A)-1
 H0=[tuple((-1 if j&1 else 1)*u for u in circle(V[j//2]))for j in h];den=lcm(*(u.denominator for a in H0 for u in a));HH=[tuple(int(den*u)for u in a)for a in H0]
 C=max(abs(u)for a in HH for u in a)+max(abs(u)for P0 in A for _,v in P0 for u in v);B=64*C*C+1
 Q=[tuple(sum(B**(d-i)*v[k]for i,v in P0)for k in range(2))for P0 in A];R0=100*(C+max(abs(u)for a in Q for u in a))**2
 return[(x*R0,y*R0)for x,y in HH]+Q,records
# Verify true GP, all outer edges, pair separation by H0/H3, and direct
# actual maximum convexity via independent chain DP (not context recurrence).
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def orient(a,b,c):
 z=cross((b[0]-a[0],b[1]-a[1]),(c[0]-a[0],c[1]-a[1]));assert z;return(z>0)-(z<0)
def verify(P,balance=False):
 n=len(P);q=0
 for i,j,k in combinations(range(n),3):orient(P[i],P[j],P[k]);q+=1
 for a in range(6):
  for c in range(n):
   if c not in(a,(a+1)%6):assert orient(P[a],P[(a+1)%6],P[c])>0
 for a,b in combinations(range(6,n),2):
  S=[orient(P[a],P[b],P[h])for h in range(6)];assert S[0]!=S[3]
  if balance:assert S.count(1)==3
 # x coordinate may have degeneracy: rotate projection by rational shear to avoid ties.
 k=0
 while len({x+k*y for x,y in P})<n:k+=1
 A=sorted(range(n),key=lambda i:P[i][0]+k*P[i][1]);T={(i,j,k):orient(P[A[i]],P[A[j]],P[A[k]])for i,j,k in combinations(range(n),3)};best=1
 for a in range(n-1):
  U=[[0]*n for _ in range(n)];V=[[0]*n for _ in range(n)]
  for j in range(a+1,n):
   U[a][j]=V[a][j]=1
   for i in range(a+1,j):
    U[i][j]=max((U[h][i]+1 for h in range(a,i)if U[h][i]and T[h,i,j]>0),default=0)
    V[i][j]=max((V[h][i]+1 for h in range(a,i)if V[h][i]and T[h,i,j]<0),default=0)
   best=max(best,max(U[i][j]for i in range(a,j))+max(V[i][j]for i in range(a,j)))
 return{'points':n,'triples':q,'convexity':best,'inner_pairs':(n-6)*(n-7)//2}
def comb(path):
 T=None
 for p,b in reversed(path):T=(p,None,T)if b else(p,T,None)
 return T
if __name__=='__main__':
 import json
 N,h,e,t,w=three_scan();print(N,h,e,t,w,flush=True);assert N==18749 and sum(h[10:])==0 and h[9]==1664
 X,R=physical(comb(w),(8,1,5,11,2,6));V=verify(X,True);assert V['convexity']==6 and len(X)==16
 D={'path':w,'actual_stock':[[hex(x),hex(y)]for x,y in X],'physical':V,'max_depth':9};print(json.dumps(D));print('MATCH independent three-sector state graph and sharp actual depth9 comb')
