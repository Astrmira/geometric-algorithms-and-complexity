#!/usr/bin/env python3
"""Literal Fraction-coordinate and true strict ellipse replay for one class0 stock."""
from model import *
from pathlib import Path
from fractions import Fraction as F
import sys,json
def audit(rec):
 X,Y=tuple(rec['X']),tuple(rec['Y']);code=int(rec['orientation_code']);assert code==W0[0] and order_pairs(code)[63]==(X,Y)
 ex=[tuple(map(F,x))for x in rec['gap_rationals']];assert len(ex)==2 and all(len(x)==7 and min(x)>0 for x in ex)
 PP=[[F(0),F(0)]for _ in range(8)]
 for ax,O in enumerate((X,Y)):
  gaps=list(ex[ax]);total=sum(gaps,F(0));q=F(0)
  for k,i in enumerate(O):
   PP[i][ax]=q/total
   if k<7:q+=gaps[k]
 P=[tuple(p)for p in PP];assert P==[tuple(map(F,r))for r in rec['P']]
 sub=lambda a,b:(a[0]-b[0],a[1]-b[1]);cr=lambda a,b:a[0]*b[1]-a[1]*b[0]
 dx,dy,col=determinants(code)
 for t in T:
  a,b,c=t;assert ori(code,t)*cr(sub(P[b],P[a]),sub(P[c],P[a]))>0
 def inc(q,o):
  a,b,c,d=q;U,V,W=(sub(P[i],P[d])for i in (a,b,c));z=[P[i][o]**2-P[d][o]**2 for i in (a,b,c)]
  return cr(U,V)*z[2]+cr(V,W)*z[0]+cr(W,U)*z[1]
 ts=[]
 for q in Q:
  a,b=inc(q,0),inc(q,1);assert dx[q]*a>0 and dy[q]*b>0
  if cross_edges(code,q)is not None:assert a*b<0;ts.append(-a/b)
 lo,hi=min(ts)*F(999,1000),max(ts)*F(1001,1000)
 assert lo==F(rec['rho_low']) and hi==F(rec['rho_high']) and hi/lo==F(rec['g_squared'])
 assert hi/lo < F(rec['claimed_upper'])**2
 checks=0;V=[]
 for rho in (lo,hi):
  B0=set()
  for i,j in E:
   a,b=P[i],P[j];d=sub(b,a);n=(-rho*d[1],d[0]);m=tuple((x+y)/2 for x,y in zip(a,b));qm=lambda u,v:u[0]*v[0]+rho*u[1]*v[1];assert qm(d,n)==0 and n!=(0,0)
   lower=[];upper=[]
   for k,p in enumerate(P):
    if k in (i,j):continue
    h=2*qm(sub(p,a),n);g=qm(sub(p,a),sub(p,b));assert h!=0
    (upper if h>0 else lower).append(g/h)
   l=max(lower,default=None);h=min(upper,default=None)
   if l is not None and h is not None and l>=h:continue
   t=(l+h)/2 if l is not None and h is not None else l+1 if l is not None else h-1 if h is not None else F(0)
   center=(m[0]+t*n[0],m[1]+t*n[1]);power=lambda p:qm(sub(p,center),sub(p,center));R=power(a);assert R==power(b)>0
   ds=[power(p)-R for k,p in enumerate(P)if k not in(i,j)];assert all(x>0 for x in ds);R0=R+min(ds)/2
   assert all((power(p)<R0)==(k in (i,j))for k,p in enumerate(P));checks+=len(ds);B0.add((i,j))
  V.append(B0)
 assert len(V[0]|V[1])==28 and len(V[0])==len(V[1])==18
 print('CLASS0 ORDER63 literal',56,'orientation',140,'rank-one determinants',len(ts),'crossing walls',len(V[0]),len(V[1]),'physical strict pairs',checks,'positive outsider slacks, all28 exact, g<'+rec['claimed_upper'])
if __name__=='__main__':
 if not __debug__:raise RuntimeError('assertions required')
 audit(json.loads(Path(sys.argv[1]).read_text()))
