"""Exact independent projection tests over full bounded interior/exterior clipped cells."""
from pathlib import Path
from fractions import Fraction as F
from itertools import combinations,product
import sys,json,random
p=Path(__file__).resolve().parent;sys.path.insert(0,str(p.parent/'es-fixed-two-line-final-cc'))
from two import *
def cutcells(X,B):
 C=[((),[tuple(map(F,q)) for q in B])]
 for a,b in combinations(X,2):
  D=[]
  for s,W in C:
   for w in(-1,1):
    G=clip(W,scale(line(a,b),w))
    if G:D.append((s+(w,),G))
  C=D
 return C
def anchors(V):
 R=rayorder(V);M={ray(v):i for i,v in enumerate(V)}
 G=[(M[b],M[a])for a,b in zip(R,R[1:]+R[:1])if cross(a,b)<0]
 assert len(G)<=1
 return G[0]if G else None
def cone(X,p,Y):
 n=len(X);q=next(z for z in X if z!=p);w=perp(sub(q,p))
 if dot(w,sub(mean(Y),p))<0:w=scale(w,-1)
 V=[sub(y,p)for y in Y if y!=p];assert all(dot(w,v)>=0 for v in V)
 # order over the closed halfplane; zero dot is an endpoint
 def key(v):
  a=dot(w,v);b=cross(w,v)
  return (1,b/a)if a>0 else(0,0)if b<0 else(2,0)
 a=min(V,key=key);b=max(V,key=key);assert cross(a,b)>=0
 return a,b,w
def prop(X,C,D,sx,sy,x,mask,cons,ext=None):
 V=[scale(sub(x,p),w)for p,w in zip(X,mask)];E=anchors(V)if ext is None else ext
 if E is None:return False
 if sx==sy:return True
 a,b=E;Y=mean(D)
 if cross(V[a],sub(Y,x))>0 and cross(V[b],sub(Y,x))>0:return True
 L=list(combinations(X,2));k=next(i for i,t in enumerate(zip(sx,sy))if t[0]!=t[1]);q,r=L[k];normal=scale(line(q,r)[:2],sy[k])
 for j,s in ((b,mask[b]),(a,-mask[a])):
  e,f,w=cons[j];q=sub(x,X[j]);z=scale(q,sgn(dot(w,q)))
  if cross(e,z)>0 and cross(z,f)>0 and dot(normal,scale(q,s))>0:return True
 return False
def brute(X,D,x,mask):
 W=D[:]
 for p,s in zip(X,mask):
  W=clip(W,scale(line(p,x),s))
  if not W:return False
 return bool(W)
def run():
 rng=random.Random(2831);R=[]
 stocks=[[(0,0),(6,0)],[(0,0),(6,0),(1,5)],[(0,0),(7,0),(7,5),(1,6)],[(0,0),(8,0),(7,5),(1,7),(3,2)],[(0,0),(8,0),(9,5),(4,8),(-2,4)]]
 for src in stocks:
  X=[tuple(map(F,q))for q in src];C=cutcells(X,[(-20,-20),(20,-20),(20,20),(-20,20)]);n=len(X);D=[(s,P,[cone(X,p,P)for p in X])for s,P in C];V=[(i,j)for i in range(len(C))for j in range(len(C))];rng.shuffle(V)
  r={'n':n,'cells':len(C),'cell_pairs':0,'tests':0,'positive':0,'same_cell':0,'one_sided_mask':0}
  for i,j in V[:min(160,len(V))]:
   sx,A=C[i];sy,B,Q=D[j];z=mean(A);Y=[z,mean([z,A[0]]),mean([z,A[-1]])]
   r['cell_pairs']+=1
   for mask in product((-1,1),repeat=n):
    for x in Y:
     a=brute(X,B,x,mask);b=prop(X,A,B,sx,sy,x,mask,Q);assert a==b,(src,i,j,x,mask,a,b)
     r['tests']+=1;r['positive']+=a;r['same_cell']+=i==j;r['one_sided_mask']+=len(set(mask))==1
  R.append(r);print('MATCH',r,flush=True)
 return R
if __name__=='__main__':
 R=run();s=json.dumps(R,indent=2)+'\n'
 if(p/'results.json').exists():assert(p/'results.json').read_text()==s
 else:(p/'results.json').write_text(s)
 print('MATCH exact pair projection tests')
