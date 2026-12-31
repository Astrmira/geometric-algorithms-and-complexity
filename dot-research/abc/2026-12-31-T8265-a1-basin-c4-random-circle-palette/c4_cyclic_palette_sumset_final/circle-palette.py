"""Strict selectable pairs of a concyclic stock = open angular Voronoi pair-sum arcs. Standard library, rational tests, independent metric-center oracle."""
from fractions import Fraction as F
from functools import cmp_to_key,lru_cache
from itertools import combinations as C
from math import gcd,lcm
from random import Random
import json
if not __debug__:raise RuntimeError('no -O')
def sub(p,q):return p[0]-q[0],p[1]-q[1]
def add(p,q):return p[0]+q[0],p[1]+q[1]
def sc(a,p):return a*p[0],a*p[1]
def dot(p,q):return p[0]*q[0]+p[1]*q[1]
def cr(p,q):return p[0]*q[1]-p[1]*q[0]
def turn(p):return -p[1],p[0]
def zz(p,q):return p[0]*q[0]-p[1]*q[1],p[0]*q[1]+p[1]*q[0]
def unit(t):t=F(t);return (1-t*t)/(1+t*t),2*t/(1+t*t)
def ray(p):
 x,y=map(F,p);m=lcm(x.denominator,y.denominator);a,b=int(m*x),int(m*y);g=gcd(a,b);assert g;return a//g,b//g
def cmp(p,q):
 h=lambda u:u[1]<0 or(u[1]==0 and u[0]<0)
 if h(p)!=h(q):return int(h(p))-int(h(q))
 c=cr(p,q);return (c<0)-(c>0)
def arcs(P):
 n=len(P);B=[ray(sc(-1,turn(sub(P[(i+1)%n],P[i]))))for i in range(n)]
 return {(i,j):(ray(zz(B[(i-1)%n],B[(j-1)%n])),ray(zz(B[i],B[j])))for i,j in C(range(n),2)if j-i not in (1,n-1)}
def good(A,u):a,b=A;return cr(a,u)>0 and cr(u,b)>0
def inside(a,b):
 c=cr(a,b)
 if c==0:assert dot(a,b)<0;return turn(a)
 return ray(sc(1 if c>0 else -1,add(a,b)))
def palette(P):
 A=arcs(P)
 if not A:return [(1,0)],[],[],[]
 D=sorted({w for a in A.values() for w in a},key=cmp_to_key(cmp));n=len(D);S=[inside(v,D[(i+1)%n])for i,v in enumerate(D)]
 Y=[{i for i,u in enumerate(S)if good(a,u)}for a in A.values()];assert all(Y)
 best=None
 for pivot in range(n):
  order=[(pivot+i)%n for i in range(1,n)];V=[{j for j,u in enumerate(order)if u in v}for v in Y if pivot not in v]
  assert all(max(I)-min(I)+1==len(I)for I in V)
  ix=-1;J=[pivot]
  for right,left in sorted((max(I),min(I))for I in V):
   if ix<left:ix=right;J.append(order[ix])
  if best is None or len(J)<len(best):best=J
 out=[S[i]for i in best];assert all(any(good(a,u)for u in out)for a in A.values())
 return out,D,S,Y
def direct(P,i,j,u):
 # Fixed independently constructed SPD Q and a free ellipse center constrained by equality at i,j.
 x,y=u;h=F(1,2*(1+abs(x)+abs(y)))
 def pw(p):a,b=p;return a*a+b*b+h*(x*(a*a-b*b)+2*y*a*b)
 d=sub(P[j],P[i]);B=turn(d);l0=sc((pw(P[i])-pw(P[j]))/dot(d,d),d)
 lo=hi=None
 for k,p in enumerate(P):
  if k in(i,j):continue
  v=sub(p,P[i]);z=pw(p)-pw(P[i])+dot(v,l0);b=dot(v,B)
  if b>0:lo=max(lo,-z/b)if lo is not None else -z/b
  elif b<0:hi=min(hi,-z/b)if hi is not None else -z/b
  elif z<=0:return False
 return lo is None or hi is None or lo<hi
def brute(Y,S):
 masks=[sum(1<<j for j,Z in enumerate(Y)if i in Z)for i in range(len(S))];full=(1<<len(Y))-1
 @lru_cache(None)
 def rec(state):
  if state==full:return 0
  bit=(full^state)&-(full^state);return 1+min(rec(state|m)for m in masks if m&bit)
 return rec(0)
def signarc(x,a,b,M):
 v=(x-a)%M;l=(b-a)%M
 return 0 if v in (0,l) else (1 if v<l else -1)
def run():
 r=Random(27161);stocks=tests=bs=regs=0;Pal=[]
 for n in range(4,11):
  V=sorted(r.sample(range(-42,45),n));P=[unit(F(z,7))for z in V];A=arcs(P);out,D,S,Y=palette(P);stocks+=1;Pal.append(len(out))
  for u in D+S:
   for i,j in C(range(n),2):
    yes=(i,j)not in A or good(A[i,j],u);assert yes==direct(P,i,j,u);tests+=1
  if n<=9:assert len(out)==brute(Y,S);bs+=1
 for n in range(4,65):
  for i,j in C(range(n),2):
   if j-i in(1,n-1):continue
   h=(i+j)%n
   delta=0 if n%2 and h==n-1 else (-1 if h%2 else 1)
   for v in range(n):
    a=signarc(2*v,2*i,2*j,2*n);b=signarc(2*v,2*i+delta,2*j+delta,2*n)
    assert (a*b>0)==(v not in(i,j));regs+=1
 lows=[]
 for m in (4,8,16,32,64):
  centers=[8*2**i for i in range(m)];M=2**(m+6);vals=sorted(centers[i]+centers[j]for i,j in C(range(m),2))
  assert len(vals)==m*(m-1)//2 and max(vals)<M//2 and all(v-u>=8 for u,v in zip(vals,vals[1:]));lows.append([3*m,len(vals)])
 print(json.dumps(dict(rational_concyclic_stocks=stocks,predicates_against_true_fixed_SPD_center=tests,exact_brute_stabbing_controls=bs,optimal_palette_sizes=Pal,regular_grid_exact_sign_checks=regs,Sidon_stock_lower_bounds=lows),sort_keys=True))
if __name__=='__main__':run()
