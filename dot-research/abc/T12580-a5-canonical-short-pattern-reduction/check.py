from fractions import Fraction as F
from random import Random
from math import comb
import json
rng=Random(2027010157);checks=0
def ck(v):
 global checks
 checks+=1
 assert v
stats=dict(equal_shape_merges=0,signed_PSD_scores=0,empty_shape_splits=0,shape_counts=0,positive_shape_obstructions=0)
def outer(v):return [[a*b for b in v] for a in v]
def form(M,v):return sum(M[i][j]*v[i]*v[j] for i in range(len(v)) for j in range(len(v)))
for n in range(2,21):
 for r in range(1,8):
  ck(sum(comb(n-l+r,r) for l in range(1,n+1))==comb(n+r,r+1));stats['shape_counts']+=1
  for _ in range(35):
   l=rng.randrange(1,n+1);j=[0]*r
   for t in range(rng.randrange(n-l+1)):j[rng.randrange(r)]+=1
   s=[F(rng.randrange(1,20),16) for t in range(rng.randrange(1,15))]
   vals=[]
   for a in s:
    y=[F(0)]*r
    for t in range(rng.randrange(16*l+1)):y[rng.randrange(r)]+=F(1,16*n)
    vals.append(y)
   S=sum(s);yb=[sum(s[t]*vals[t][i] for t in range(len(s)))/S for i in range(r)]
   ck(sum(yb)<=F(l,n))
   old=[[sum(s[t]*((F(j[i],n)+vals[t][i])*(F(j[k],n)+vals[t][k])-F(j[i]*(i==k),n*n)) for t in range(len(s))) for k in range(r)]for i in range(r)]
   new=[[S*((F(j[i],n)+yb[i])*(F(j[k],n)+yb[k])-F(j[i]*(i==k),n*n)) for k in range(r)] for i in range(r)]
   delta=[[old[i][k]-new[i][k] for k in range(r)]for i in range(r)]
   for i in range(r):
    for k in range(r):ck(delta[i][k]==sum(s[t]*(vals[t][i]-yb[i])*(vals[t][k]-yb[k]) for t in range(len(s))))
   for _ in range(6):
    v=[F(rng.randrange(-20,21),8) for i in range(r)];ck(form(delta,v)>=0);stats['signed_PSD_scores']+=1
   stats['equal_shape_merges']+=1
   # Empty primary split always PSD.
   y=vals[0];M=outer(y);d=[[s[0]*(1-F(1,l))*z for z in row] for row in M]
   ck(sum(y)/l<=F(1,n))
   for _ in range(3):ck(form(d,[F(rng.randrange(-9,10),4) for i in range(r)])>=0)
   stats['empty_shape_splits']+=1
# Explicit obstruction: n=3, one type-1 primary, type-2 tail 1/2,
# any two lp1 split preserving primary and tail has missing off-diagonal.
for t in range(17):
 y0=F(1,6)+F(t,96);y1=F(1,2)-y0
 ck(y0<=F(1,3) and y1<=F(1,3));a=F(1,3)
 # Put sole type-1 primary on first slot.
 d11=F(0);d12=a*y1;d22=F(1,4)-y0*y0-y1*y1
 ck(d12>=F(1,18));ck(d11*d22-d12*d12<0)
 stats['positive_shape_obstructions']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
