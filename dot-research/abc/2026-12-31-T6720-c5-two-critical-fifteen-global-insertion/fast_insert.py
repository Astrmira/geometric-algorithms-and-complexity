"""Exact fixed-base full insertion catalogue from old strict score rays, numerical candidate search only."""
from fractions import Fraction as F
from itertools import combinations as C
from pathlib import Path
from core import catalogue,row,dot,kernel,mask
import math,json,sys,time,random
import numpy as np
D=Path(__file__).parent
P0=[[F(x)for x in z.split()]for z in (D/'alternative16.txt').read_text().splitlines()[1:]]
def make(i):
 Q=P0[:i]+P0[i+1:];n=len(Q);scale=max(abs(x)for p in Q for x in p);Q=[[x/scale for x in p]for p in Q]
 Y=[row([*p,F(1),dot(p,p)])for p in Q]+[[0,0,0,0,1]]
 F5=[mask(I)for I in C(range(n+1),5)];fi={x:j for j,x in enumerate(F5)};CV={}
 for J in C(range(n+1),3):
  t=mask(J);CV[t]=sum(1<<fi[t|mask(K)]for K in C(set(range(n+1))-set(J),2))
 W={}
 for I in C(range(n+1),4):
  w=kernel([Y[j]for j in I]);h=[dot(w,y)for y in Y]
  for s in(-1,1):
   if s*h[-1]>0:continue
   a=[j for j in range(n)if s*h[j]>0];z=[j for j in range(n)if not h[j]]
   if len(a)>3:continue
   v=[s*x for x in w];g=math.gcd(*v);v=tuple(x//g for x in v)
   if v not in W:W[v]=[0,0]
   if len(a)<=2:
    for J in C(z,2-len(a)):W[v][0]|=CV[mask(a+list(J)+[n])]
   for J in C(z,3-len(a)):W[v][1]|=CV[mask(a+list(J))]
 caps=list(W);pos=[W[x][0]for x in caps];neg=[W[x][1]for x in caps]
 M=np.array([[float(F(x,max(map(abs,v))))for x in v]for v in caps],float)
 print('INIT',i,len(caps),len(F5),flush=True)
 return Q,scale,M,caps,pos,neg,len(F5)
def eval_row(s,pos,neg,N):
 m=0
 for j,v in enumerate(s):
  if v>0:m|=pos[j]
  elif v<0:m|=neg[j]
 return N-m.bit_count()
def exact_eval(x,caps,pos,neg,N):
 x=[F(a)for a in x];q=[*x,F(1),dot(x,x)]
 s=[dot(w,q)for w in caps];return eval_row(s,pos,neg,N)
def run(i,seed):
 Q,scale,M,caps,pos,neg,N=make(i);rng=np.random.default_rng(seed)
 p0=np.array([float(x/scale)for x in P0[i]])
 def score(x):
  z=np.r_[x,1.,x@x];return eval_row(M@z,pos,neg,N)
 def qexact(x):return [F(int(round(float(t)*1e13)),10**13)for t in x]
 best=score(p0);x=p0.copy();print('START',i,best,exact_eval(qexact(x),caps,pos,neg,N),flush=True)
 def save(x,z,k):
  X=qexact(x);e=exact_eval(X,caps,pos,neg,N)
  if e!=z:return
  P=Q+[X];T,_,_=catalogue(P);H=[S for S in C(range(16),5)if all(mask(J)not in T for J in C(S,3))];assert len(H)==z
  (D/f'best{i}.json').write_text(json.dumps(dict(P=[[str(a)for a in p]for p in P],X=list(map(str,X)),actual_triples=len(T),safe_fives=len(H),holes=H),indent=2))
  print('BEST',i,k,z,len(T),list(map(float,X)),flush=True)
 save(x,best,0);B=x.copy()
 for k in range(300000):
  if k%3000==0:x=B.copy();cur=best
  if k%10==0:
   y=rng.uniform(-1,1,3)*10**rng.uniform(-1,.6)
  elif k%7==0:
   y=np.array(Q[rng.integers(0,len(Q))],float)+rng.normal(0,10**rng.uniform(-5,-.4),3)
  else:y=x+rng.normal(0,10**rng.uniform(-6,.1),3)
  z=score(y)
  if z<best:
   e=exact_eval(qexact(y),caps,pos,neg,N)
   if e<best and e==z:
    B=y.copy();best=e;save(B,best,k)
    if not best:return
  temp=4*.001**((k%3000)/3000.)
  if z<=cur or rng.random()<math.exp(min(0,(cur-z)/temp)):cur=z;x=y
  if k%20000==0:print('STEP',i,k,best,flush=True)
 print('DONE',i,best,flush=True)
if __name__=='__main__':run(int(sys.argv[1]),int(sys.argv[2]))
