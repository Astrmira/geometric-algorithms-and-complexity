import sys,time,math,json
from itertools import combinations
from functools import cmp_to_key,lru_cache
from fractions import Fraction as F
from dataclasses import dataclass
from geometry import bits,features,V,H
N=54;ALL=(1<<N)-1
# 0..9 positive feature rays, 10..19 their negatives, 20..25 original hull rays.
ray=[]
for s,r in features:
 t=F(10*s+F(r,5),9000);p,q=t.numerator,t.denominator;ray.append((q*q-p*p,2*p*q))
ray += [(-x,-y)for x,y in ray];ray += H
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def cmp(a,b):
 def half(x):return 0 if x[1]>0 or x[1]==0 and x[0]>0 else 1
 s,t=half(ray[a]),half(ray[b])
 if s!=t:return s-t
 d=cross(ray[a],ray[b]);return -(d>0)+(d<0)
order=sorted(range(26),key=cmp_to_key(cmp));pos={a:i for i,a in enumerate(order)}
def incl(a,b,z):return (pos[z]-pos[a])%26<=(pos[b]-pos[a])%26
def short(a,b):return a==b or cross(ray[a],ray[b])>0
def ext(E):
 if not E:return (-1,-1,0)
 if len(E)==1:return(E[0],E[0],1)
 for a,b in combinations(E,2):
  for u,w in((a,b),(b,a)):
   if short(u,w)and all(incl(u,w,z)for z in E):return u,w,len(E)
 return None
def addray(C,d):
 a,b,k=C
 if k==0:return d,d,1
 assert d not in(a,b)
 if incl(a,b,d):return a,b,k+1
 if short(d,b)and incl(d,b,a):return d,b,k+1
 if short(a,d)and incl(a,d,b):return a,d,k+1
 return None
def samehalf(C,f):
 a,b,k=C
 return not k or cross(ray[f],ray[a])*cross(ray[f],ray[b])>0
HullC={q for k in range(7)for E in combinations(range(20,26),k)if(q:=ext(E))is not None}
B=[sum(1<<i for i,x in enumerate(bits)if x>>f&1)for f in range(10)]
def planes(a):
 return tuple(sum(1<<i for i,x in enumerate(a)if x>=k)for k in range(1,8))
def dom(a,b):return all(x&~y==0 for x,y in zip(a,b))
@dataclass
class State:
 m:int
 a:bytes
 b:tuple=()
 @property
 def n(self):return self.m.bit_count()
class Node:
 def __init__(self,m):
  self.m=m;self.var=[f for f,b in enumerate(B)if m&b and m&~b]
  allowed=[f for f in range(10)if f not in self.var]
  A=[(f+10 if m&B[f] else f)for f in allowed]+list(range(20,26))
  C={(-1,-1,0)}|{(z,z,1)for z in A}
  for a,b in combinations(A,2):
   if short(b,a):a,b=b,a
   if not short(a,b):continue
   n=sum(incl(a,b,z)for z in A)
   C.update((a,b,k)for k in range(2,min(6,n)+1))
  self.ctx=sorted(C);self.idx={c:i for i,c in enumerate(self.ctx)}
  self.cap=tuple(7-c[2]for c in self.ctx)
  self.prune=tuple(i for i,c in enumerate(self.ctx)if c in HullC)
  self._map={}
 def maps(self,f,L,R):
  if f in self._map:return self._map[f]
  li=[L.idx[c]for c in self.ctx];ri=[R.idx[c]for c in self.ctx];g=[];lx=[];rx=[]
  for i,c in enumerate(self.ctx):
   if c[2]>=6 or not samehalf(c,f):continue
   a=addray(c,f);b=addray(c,f+10);assert a in L.idx and b in R.idx,(c,f,a,b)
   g.append(i);lx.append(L.idx[a]);rx.append(R.idx[b])
  Q=li,ri,g,lx,rx
  self._map[f]=Q;return Q
nodes={}
def node(m):
 if m not in nodes:nodes[m]=Node(m)
 return nodes[m]
def prune_states(D,limit=100000):
 Z=sorted((State(m,a,planes(a))for a,m in D.items()),key=lambda q:(-q.n,sum(q.a)))
 out=[];empty=None
 for q in Z:
  if not q.m:empty=q;continue
  if any(dom(r.b,q.b)for r in out):continue
  out.append(q)
  if len(out)>limit:raise RuntimeError('Pareto limit')
 if empty:out.append(empty)
 return out
def merge_profile(P,L,R,f,X,Y,both):
 li,ri,g,lx,rx=P.maps(f,L,R)
 C=bytearray(max(X[i],Y[j])for i,j in zip(li,ri))
 if both:
  for i,u,w in zip(g,lx,rx):C[i]=max(C[i],min(P.cap[i],X[u]+Y[w]))
 return bytes(C)
def combine(P,L,R,Ls,Rs,f,D,limit=100000):
 li,ri,g,lx,rx=P.maps(f,L,R)
 A=[(q,bytes(q.a[i]for i in li),bytes(q.a[i]for i in lx))for q in Ls]
 B0=[(q,bytes(q.a[i]for i in ri),bytes(q.a[i]for i in rx))for q in Rs]
 cap=P.cap;pr=P.prune
 for x,XX,XL in A:
  for y,YY,YR in B0:
   C=bytearray(map(max,XX,YY))
   if x.m and y.m:
    for i,a,b in zip(g,XL,YR):C[i]=max(C[i],min(cap[i],a+b))
   if any(C[i]>=cap[i]for i in pr):continue
   q=bytes(C);m=x.m|y.m
   if q not in D or m.bit_count()>D[q].bit_count():D[q]=m
  if len(D)>limit*5:raise RuntimeError('state count limit')
 return D
@lru_cache(None)
def fixed(m,O):
 P=node(m)
 if len(P.var)==0:return [State(0,bytes(len(P.ctx))),State(m,bytes([1]*len(P.ctx)))]
 f=next(f for f in O if f in P.var);L=node(m&~B[f]);R=node(m&B[f]);D={}
 combine(P,L,R,fixed(L.m,O),fixed(R.m,O),f,D)
 if m==ALL:
  M=max(D.values(),key=int.bit_count);print('FIXED EXACT MAX',M.bit_count(),'profiles',len(D),'labels',[i for i in range(N)if M>>i&1],flush=True)
  return [State(M,next(x for x,v in D.items()if v==M))]
 return prune_states(D)
t0=time.monotonic();stats={}
@lru_cache(None)
def adaptive(m):
 P=node(m);n=m.bit_count()
 if len(P.var)==0:return [State(0,bytes(len(P.ctx))),State(m,bytes([1]*len(P.ctx)))]
 D={}
 for f in P.var:
  L=node(m&~B[f]);R=node(m&B[f]);Ls=adaptive(L.m);Rs=adaptive(R.m)
  D=combine(P,L,R,Ls,Rs,f,D)
  if len(D)>1000 and n>12:
   Q=prune_states(D);D={q.a:q.m for q in Q}
  if n>=20:print('ADAP SPLIT',n,f,'childstates',len(Ls),len(Rs),'current',len(D),'max',max(x.bit_count()for x in D.values()),'elapsed',round(time.monotonic()-t0,1),flush=True)
 if m==ALL:
  M=max(D.values(),key=int.bit_count);print('ADAPTIVE EXACT MAX',M.bit_count(),'profiles',len(D),'labels',[i for i in range(N)if M>>i&1],flush=True)
  return [State(M,next(x for x,v in D.items()if v==M))]
 Q=prune_states(D);stats[n]=stats.get(n,0)+1
 if n>=15:print('ADAP DONE',n,'contexts',len(P.ctx),'states',len(D),'pareto',len(Q),'max',max(q.n for q in Q),'nodes',len(nodes),'elapsed',round(time.monotonic()-t0,1),flush=True)
 return Q
