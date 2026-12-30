#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations,product
from collections import Counter
from random import Random
import json
def stars(P):
 out=[]
 for i,p in enumerate(P):
  a=[]
  for j,q in enumerate(P):
   if i==j:continue
   A,B,C=[p[x]-q[x]for x in range(3)]
   if not A:continue
   b=F(B,A);c=F(C,A);a.append((j,-b/3,2*b*b/3-2*c,1 if A>0 else -1))
  out.append(a)
 return out
def danger(P):
 S=stars(P);out=set();coll=set()
 for i,ss in enumerate(S):
  for e,f in combinations(ss,2):
   if e[2]==f[2]:coll|={tuple(sorted((i,e[0]))),tuple(sorted((i,f[0])))}
   tr=False;rf=False
   for g,k in product(ss,repeat=2):
    if (g[2]==e[2] and k[2]==f[2] and g[3]==e[3] and k[3]==f[3] and g[1]-e[1]==k[1]-f[1]>0):tr=True
    if (g[2]==f[2] and k[2]==e[2] and g[3]==-f[3] and k[3]==-e[3] and g[1]+f[1]==k[1]+e[1]):rf=True
   if tr or rf:out|={tuple(sorted((i,e[0]))),tuple(sorted((i,f[0])))}
 return S,coll,out
def main():
 P=[(F(0),F(0),F(0)),(F(1),F(1),F(2)),(F(2),F(3),F(29,6)),(F(4),F(7),F(3))]
 S,C,B=danger(P)
 assert len(C)>0 and len(B)==0
 rng=Random(5728);st=Counter()
 for rep in range(40):
  # Exact cubic reflection-negation and translate coefficients/derivatives.
  a,b,c=sorted(rng.sample(range(-30,31),3))
  mu=F(a+b+c,3);h=F(rng.randrange(1,8),7)
  f=lambda t:(t-a)*(t-b)*(t-c)
  df=lambda t:(t-b)*(t-c)+(t-a)*(t-c)+(t-a)*(t-b)
  tr=lambda t:(t-a-h)*(t-b-h)*(t-c-h)
  dtr=lambda t:(t-b-h)*(t-c-h)+(t-a-h)*(t-c-h)+(t-a-h)*(t-b-h)
  rr=[2*mu-z for z in (a,b,c)]
  r0,r1,r2=rr
  ref=lambda t:(t-r0)*(t-r1)*(t-r2)
  dref=lambda t:(t-r1)*(t-r2)+(t-r0)*(t-r2)+(t-r0)*(t-r1)
  for z in (a,b,c,(a+b)/F(2),F(rng.randrange(-20,21),3)):
   assert tr(z+h)==f(z) and dtr(z+h)==df(z)
   assert ref(2*mu-z)==-f(z) and dref(2*mu-z)==df(z)
   st["signed_root_orientation_checks"]+=2
 print(json.dumps({"explicit_leading_bank":[list(map(str,p))for p in P],
                   "norm_colliding_colors":sorted(C),"dangerous_colors":sorted(B),**st},indent=2))
if __name__=="__main__":main()
