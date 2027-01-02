from fractions import Fraction as Q
from itertools import combinations
from pathlib import Path
from random import Random
import json,time
P=Path(__file__).resolve().parent
B=[(Q(0),Q(0)),(Q(10),Q(-10)),(Q(26),Q(-30))]
E=[(Q(1),Q(0)),(Q(0),Q(1)),(Q(-4,5),Q(2))]
N=[(-y,x)for x,y in E]
A=[(Q(10**10),Q(-9999999990)),(Q(7999999994),Q(-9999999970)),(Q(728891,2000),Q(-84099,200))]
e=Q(1,10**10)
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,t):return tuple(x*t for x in a)
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sgn(x):return (x>0)-(x<0)
def x(i,u,v=0):return add(B[i],add(mul(E[i],u),mul(N[i],v)))
def f1(u):return ((1-40*e)*u+400*e)/(1-e*u)
def f1inv(u):return (u-400*e)/(1-40*e+e*u)
def f0(p):return -cross(sub(p,A[0]),sub(B[1],A[0]))/cross(sub(p,A[0]),E[1])
def g2(p):return -cross(sub(B[2],A[2]),sub(p,A[2]))/cross(E[2],sub(p,A[2]))
def F(p):return g2(p)-f1(f0(p))
def fsign(u,v):return sgn(F((u,v)))
def inter(a,v,b,w):return add(a,mul(v,cross(sub(b,a),w)/cross(v,w)))
base1=x(1,Q(1,2));base2=x(2,f1(Q(1,2)));base0=inter(A[0],sub(base1,A[0]),A[2],sub(base2,A[2]))
R=Random(8392081)
def good_pair(A,B,W):
 Qs=[tuple(sgn(det(A,B,p))for p in Y)for Y in W]
 return 0 not in Qs[0] and all(s==Qs[0]for s in Qs)
def good_single(A,W):
 Qs=[tuple(sgn(det(A,Y[i],Y[j]))for i,j in combinations(range(3),2))for Y in W]
 return 0 not in Qs[0] and all(s==Qs[0]for s in Qs)
def exact_good(S,A,B,W):
 return A not in S and B not in S and A!=B and good_single(A,W) and good_single(B,W) and good_pair(A,B,W) and all(good_pair(a,A,W)and good_pair(a,B,W)for a in S)and all(det(a,b,c)!=0 for a,b in combinations(S,2)for c in(A,B))and all(det(a,A,B)!=0 for a in S)
def make(k,r):
 # center rational near base, equally spaced nodes; r small.
 u=Q(round(base0[0]*10**9),10**9);vv0=Q(round(base0[1]*10**9),10**9);U=[u-r+Q(2*j,k-1)*r for j in range(k)]
 w=r*r/Q(10**7*k*k)
 T=[]
 for t in U:
  lo=vv0-r;hi=vv0+r;assert F((t,lo))>0>F((t,hi))
  while hi-lo>w:
   mid=(lo+hi)/2
   if F((t,mid))>0:lo=mid
   else:hi=mid
  T.append((t,lo-w))
 W=[];UT=[[],[]]
 for p in T:
  l=f0(p);h=f1inv(g2(p));assert l<h
  u1=(l+h)/2;u2=(f1(u1)+g2(p))/2
  assert f1(u1)<u2<g2(p)
  UT[0].append(u1);UT[1].append(u2);W.append([p,x(1,u1),x(2,u2)])
 # each guard record family, origin, direction, target i
 G=[];L=[]
 for i,(a,b)in enumerate(zip(T,T[1:])):
  s=(b[1]-a[1])/(b[0]-a[0]);z=a[1]-s*a[0]-w
  G.append((0,(Q(0),z),(Q(1),s),0));mid=(a[0]+b[0])/2;v=z+s*mid;assert F((mid,v))<0
  L.append((mid,v))
 for t in (min(U)-r/10,max(U)+r/10):G.append((1,(t,Q(0)),(Q(0),Q(1)),0))
 # upper guard slope 1, above sample values
 z=vv0-u+3*r;G.append((2,(Q(0),z),(Q(1),Q(1)),0))
 # thin strips; when shrunk, forbidden middles robust.
 width=w/Q(10**5);bounds=[]
 for j,Y in enumerate(UT,1):
  l=min(Y)-r/10;h=max(Y)+r/10;bounds.append((l,h))
  for t in(-width,width):G.append((2*j+1,x(j,0,t),E[j],j))
  for t in (l,h):G.append((2*j+2,x(j,t,0),N[j],j))
 return W,G,L,bounds,width
def place(W,G):
 # choose groupwise transversal and tiny longitudinal offsets. Search rational
 # locations of remote centers, maintaining exact admissibility incrementally.
 S=A[:];out=[]
 assert all(good_pair(a,b,W)for a,b in combinations(A,2)) and all(good_single(p,W)for p in A)
 groups=sorted(set(k for k,a,v,j in G));R.shuffle(groups)
 for k in groups:
  lines=[(a,v,j)for h,a,v,j in G if k==h]
  good=False
  for it in range(1000):
   v0=lines[0][1];axis=0 if v0[0]!=0 else 1;T=Q(R.randrange(-2000,2001),10);C=[add(a,mul(v,(T-a[axis])/v[axis]))for a,v,j in lines]
   if len(set(C))!=len(C):continue
   D=min([max(abs(x-y)for x,y in zip(a,b))for a,b in combinations(C,2)]+[Q(1)])
   ds=D/Q(10**5);SS=S[:];OO=[]
   for (a,v,j),c in zip(lines,C):
    for q in range(10):
     p=add(c,mul(v,ds*Q(R.randint(-1000,1000),1000)));q=add(c,mul(v,ds*Q(R.randint(-1000,1000),1000)))
     if exact_good(SS,p,q,W):break
    else:break
    OO.append((k,j,len(SS),len(SS)+1));SS.extend((p,q))
   else:
    S=SS;out.extend(OO);good=True;break
  if not good:return None
 return S,out
for k in (5,9):
 start=time.monotonic();r=Q(1,1000)
 for i in range(10):
  W,G,L,bounds,width=make(k,r);z=place(W,G)
  if z:
   old,guards=z;O={'k':k,'old':[[str(v)for v in p]for p in old],'states':[[[str(v)for v in p]for p in Y]for Y in W],'guards':guards,'forbidden':[[str(t),str(v)]for t,v in L],'bounds':[[str(t)for t in T]for T in bounds],'width':str(width)}
   (P/f'case{k}.json').write_text(json.dumps(O,indent=2)+'\n');print('SUCCESS',k,len(old),'r',r,'seconds',time.monotonic()-start,flush=True);break
  print('retry',k,r,flush=True);r/=10
 else:print('FAIL',k)
