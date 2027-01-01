
from fractions import Fraction as F
from itertools import combinations
from math import prod
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def rankone_bank(P,k,i,d):
 O=P[:k];V=O[i];V0=O[i+k//2];assert V0==tuple(-x for x in V);ey=V;ex=(V[1],-V[0]);eps=F(2,3)*abs(dot(d,ex));assert eps>0
 Q=[(dot(p,ex)+eps*dot(p,ey),dot(p,ey))for p in P];outer=sorted(range(k),key=lambda j:Q[j][0]);inner=sorted(range(k,2*k),key=lambda j:Q[j][0]);assert len({Q[j][0]for j in range(2*k)})==2*k
 pairs={};outerlinks=[tuple(sorted(e))for e in zip(outer,outer[1:])];innerlinks=[tuple(sorted(e))for e in zip(inner,inner[1:])];special=[]
 for j,h in zip(outer,outer[1:]):
  a,b=Q[j][0],Q[h][0];A=-(a+b);B=F(0);C=a*b
  mid=[v for v in inner if a<Q[v][0]<b]
  if mid:
   assert len(mid)==k;special.append((j,h))
   assert (i in (j,h))^(i+k//2 in(j,h));v=i if i in(j,h)else i+k//2;w=h if j==v else j
   lam=F(-3,4)*abs(Q[w][0])*eps*(1 if v==i else -1)
   slope=(Q[h][1]-Q[j][1])/(b-a);inter=Q[j][1]-slope*a
   A-=lam*slope;B=lam;C-=lam*inter
  pairs[tuple(sorted((j,h)))]=(A,B,C)
 assert len(special)==1
 for j,h in zip(inner,inner[1:]):
  a,b=Q[j][0],Q[h][0];pairs[tuple(sorted((j,h)))]=(-(a+b),F(0),a*b)
 for v in (i,i+k//2):
  for p in inner:
   up,yp=Q[p];uv,yv=Q[v];lam=-(uv-up)**2/(yv-yp)
   pairs[tuple(sorted((v,p)))]=(-2*up,lam,up*up-lam*yp)
 assert len(pairs)==4*k-2
 return Q,eps,pairs,outerlinks,innerlinks
def check_stock(D):
 k=D['k'];P=[tuple(map(F,p))for p in D['points']];d=tuple(map(F,D['center']));assert len(P)==2*k and len(set(P))==2*k and k%2==0
 allpairs=set();out=set();inn=set();qcnt=0;min_margin=None;etas=[]
 for i in range(k//2):
  Q,eps,pairs,ol,il=rankone_bank(P,k,i,d);assert not set(ol)&out and not set(il)&inn;out.update(ol);inn.update(il)
  eta=F(D['eta'][i]);assert eta>0;etas.append(eta)
  for e,(A,B,C)in pairs.items():
   a,b=e;ya,yb=Q[a][1],Q[b][1]
   for j,(u,y)in enumerate(Q):
    f=u*u+A*u+B*y+C;z=f+eta*(y-ya)*(y-yb)
    if j in e:assert f==0 and z==0
    else:
     assert f>0 and z>0,(k,i,e,j,float(f),float(z));qcnt+=1
     if min_margin is None or z<min_margin:min_margin=z
   allpairs.add(e)
 assert out==set(combinations(range(k),2))and inn==set(combinations(range(k,2*k),2))
 assert allpairs==set(combinations(range(2*k),2))
 print('TWO RING EXACT',k,2*k,k//2,'pairs',len(allpairs),'strict outsider checks',qcnt,'min margin display',float(min_margin),'eta min',float(min(etas)),flush=True)
def choose_eta(P,k,i,d):
 Q,eps,pairs,_,_=rankone_bank(P,k,i,d);eta=F(1)
 for e,(A,B,C)in pairs.items():
  a,b=e;ya,yb=Q[a][1],Q[b][1]
  for j,(u,y)in enumerate(Q):
   f=u*u+A*u+B*y+C
   if j in e:assert not f;continue
   assert f>0,(k,i,e,j,float(f));h=(y-ya)*(y-yb)
   if h<0:eta=min(eta,f/(-2*h))
 return eta/2

if __name__=='__main__':
 from pathlib import Path
 import hashlib
 B=Path(__file__).parent;M=json.loads((B/'manifest.json').read_text())
 for ref in M['stocks']:
  b=(B/ref['file']).read_bytes();assert len(b)==ref['bytes'] and hashlib.sha256(b).hexdigest()==ref['sha256'];check_stock(json.loads(b))
 print('ALL TWO RING CONTROLS PASS',flush=True)
