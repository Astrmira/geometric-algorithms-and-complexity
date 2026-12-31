"""Exact ordinary maximal-unlocker complete-shadow controls in dimensions 2..7."""
from fractions import Fraction as F
from pathlib import Path
import itertools as I,json,collections
from core import dot,sub,mask
D=Path(__file__).parent
def ball(P,c,r2,T):
 assert r2>0 and all(((dot(sub(p,c),sub(p,c))<r2)==(i in T)) and dot(sub(p,c),sub(p,c))!=r2 for i,p in enumerate(P))
 return dict(trace=mask(T),center=list(map(str,c)),radius2=str(r2))
def build(d,q):
 m=d-1;A=[tuple(F(i==j)for i in range(m))for j in range(m)]
 if m==1:v=(F(-1),)
 else:
  z=4*(m-1);v=tuple([F(-4,1+z)]*(m-1)+[F(1-z,1+z)])
 assert all(a<0 for a in v) and dot(v,v)==1
 A.append(v);w=[-a for a in v]+[F(1)];ss=sum(w);w=[a/ss for a in w]
 assert all(sum(t*p[j]for t,p in zip(w,A))==0 for j in range(m))
 r=F(1)if q==0 else F(1,2);U=[tuple(r*x for x in p)+(F(0),)for p in A]
 a=tuple([F(0)]*m+[F(-1)]);b=tuple([F(0)]*m+[F(1)])
 X=[tuple([F(0)]*m+[F(k)])for k in (-12,10,14)]
 P=[a,b]+U+X;return P,w,r
def shadow(d,q):
 P,w,r=build(d,q);W=set(range(d+2));U=set(range(2,d+2));O=set(range(d+2,len(P)));q0=r*r-1;assert (q0==0)==(q==0)
 assert all(wi>0 for wi in w) and sum(w)==1
 # Affine relation anchor weights +1/2, unlocker weights -w, valid in projected geometry.
 dep=[F(1,2),F(1,2)]+[-x for x in w];assert sum(dep)==0 and all(sum(t*p[j]for t,p in zip(dep,P))==0 for j in range(d))
 # Missing pair: bisector centers x_d=0, weighted competitor comparison constant q0<=0.
 assert sum(t*(dot(P[i],P[i])-1)for i,t in zip(range(2,d+2),w))==q0 and q0<=0
 B=[];n=len(P)
 for k in range(d+3):
  for S0 in I.combinations(sorted(W),k):
   S=set(S0)
   if S=={0,1} or (q==0 and S==U):continue
   if q==0:
    # W all on unit sphere. Build signed affine score values satisfying the one Radon relation.
    h=[F(1)if i in S else F(-1)for i in sorted(W)];v=[a*b for a,b in zip(dep,h)];pos=sum(x for x in v if x>0);neg=-sum(x for x in v if x<0);assert pos>0 and neg>0
    h=[t*neg/pos if v[i]>0 else t for i,t in enumerate(h)];assert sum(a*b for a,b in zip(dep,h))==0
    z=(h[0]+h[1])/2; slope=[(h[i]-z) for i in range(2,d+1)]+[(h[1]-h[0])/2]
    assert len(slope)==d and all(dot(slope,p)+z==h[i]for i,p in enumerate(P[:d+2]))
    eps=F(1,2*(1+abs(z)))
    for i in O:
     g=dot(slope,P[i])+z;n0=dot(P[i],P[i])-1
     if g>0:eps=min(eps,n0/(2*g))
    c=[eps*x/2 for x in slope];r2=dot(c,c)+1+eps*z
   else:
    T=S&U
    if not T:
     if not S:c=[F(100)]*d;r2=F(1)
     else:
      j=next(iter(S));c=P[j];r2=min(dot(sub(P[i],c),sub(P[i],c))for i in range(n)if i!=j)/4
    else:
     z=(q0-sum(w[i-2]for i in U-T))/sum(w[i-2]for i in T);assert z<0
     g=[z if i in T else F(1)for i in range(2,d+2)];assert sum(a*b for a,b in zip(w,g))==q0
     c=[(q0-g[i])/(2*r)for i in range(d-1)]+[F(0)]
     Q=[dot(sub(p,c),sub(p,c))for p in P];assert all(Q[i]-Q[0]==g[i-2]for i in U); assert Q[0]==Q[1]
     if {0,1}<=S:r2=(Q[0]+min(Q[i]for i in (U-T)|O))/2
     elif not(S&{0,1}):r2=(max(Q[i]for i in T)+Q[0])/2
     else:
      a=next(iter(S&{0,1}));b=1-a;v=sub(P[a],P[b]);eps=F(1)
      for i in U|O:
       for j in (0,1):
        delta=abs(2*dot(v,sub(P[i],P[j])))
        if delta:eps=min(eps,abs(Q[i]-Q[j])/(2*delta))
      c=[x+eps*y for x,y in zip(c,v)];Q1=[dot(sub(p,c),sub(p,c))for p in P];assert Q1[a]<Q1[b];r2=(Q1[a]+Q1[b])/2
   B.append(ball(P,c,r2,S))
 assert len(B)==(1<<(d+2))-(2 if q==0 else 1)
 # Every U label is a completion via actual ordinary triple; no outsider completion
 # because its deletion leaves the weighted obstruction untouched.
 assert all(any(x['trace']==mask([0,1,i])for x in B)for i in U)
 C=[]
 if q<0:
  for h in (0,1):
   c=tuple([F(0)]*(d-1)+[(1-r*r)*P[h][-1]/2]);r2=dot(sub(P[h],c),sub(P[h],c))
   assert all((dot(sub(p,c),sub(p,c))==r2)if i in U|{h}else dot(sub(p,c),sub(p,c))>r2 for i,p in enumerate(P))
   C.append(dict(cell=mask(U|{h}),center=list(map(str,c)),radius2=str(r2)))
 else:
  assert all(dot(p,p)==1 if i in W else dot(p,p)>1 for i,p in enumerate(P))
  C.append(dict(cell=mask(W),center=['0']*d,radius2='1'))
 return dict(d=d,case='cospherical'if q==0 else 'split',physical=[[str(x)for x in p]for p in P],weights=list(map(str,w)),gap=str(q0),ball_witnesses=B,empty_cells=C)
def run():
 O=[];T=collections.Counter()
 for d in range(2,8):
  for q in (0,-1):
   x=shadow(d,q);O.append(x);T['witnesses']+=len(x['ball_witnesses']);T['comparisons']+=len(x['ball_witnesses'])*len(x['physical']);T['empty_cells']+=len(x['empty_cells'])
   print(d,x['case'],len(x['ball_witnesses']),len(x['empty_cells']),flush=True)
 print('TOTAL',dict(T),flush=True)
 (D/'general-replay.json').write_text(json.dumps(dict(controls=O,total=dict(T)),indent=2,sort_keys=True))
if __name__=='__main__':run()
