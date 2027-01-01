#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from math import prod
import random,json
def det(A):
 if not A:return F(1)
 if len(A)==1:return A[0][0]
 return sum((-1)**j*A[0][j]*det([r[:j]+r[j+1:] for r in A[1:]]) for j in range(len(A)))
def sq(v):return sum(x*x for x in v)
def audit(t,s,C):
 t=list(map(F,t));s=list(map(F,s));C=[list(map(F,q)) for q in C]
 A=[[x,F(0),F(0)] for x in t];B=[[F(0),y,F(1)] for y in s];P=A+B+C
 assert len({tuple(p) for p in P})==len(P)
 N=len(t)-1;M=len(s)-1;Z={};G={};E=set();powchecks=0
 Fs=[[(1-z)*t[i]*t[i+1]-x*(t[i]+t[i+1]) for i in range(N)] for x,y,z in C]
 Gs=[[z*s[j]*s[j+1]-y*(s[j]+s[j+1]) for j in range(M)] for x,y,z in C]
 def nei(i,n):return [j for j in (i-1,i+1) if 0<=j<n]
 for i in range(N):
  for j in range(M):
   a=(t[i]+t[i+1])/2;b=(s[j]+s[j+1])/2;c=(1+t[i]*t[i+1]-s[j]*s[j+1])/2
   center=[a,b,c];rho=sq(center)+(-t[i]*t[i+1]);assert rho>0
   contacts=[i,i+1,len(t)+j,len(t)+j+1]
   Q=[sq([x-y for x,y in zip(p,center)])-rho for p in P]
   assert all((Q[k]==0 if k in contacts else Q[k]>0) for k in range(len(t)+len(s)))
   for k,(x,y,z) in enumerate(C):
    assert Q[len(A)+len(B)+k]==Fs[k][i]+Gs[k][j]+x*x+y*y+z*z-z
   powchecks+=len(Q)
   if any(q<0 for q in Q[len(A)+len(B):]):E.add((i,j));continue
   zero=[k for k in range(len(C)) if Q[len(A)+len(B)+k]==0]
   if zero:Z[(i,j)]=zero
   if len(zero)==1:
    k=zero[0];L=[P[l] for l in contacts]+[C[k]]
    if all(det([[F(1)]+p for p in J]) for J in combinations(L,4)):
     G[(i,j)]=[k]
 def charge(T,cap):
  exc=0;count=[0]*len(C);neighbors={}
  for (i,j),zero in T.items():
   k=zero[0];fl=[ii for ii in nei(i,N) if Fs[k][ii]<Fs[k][i]]
   gl=[jj for jj in nei(j,M) if Gs[k][jj]<Gs[k][j]]
   if fl:q=(fl[0],j)
   elif gl:q=(i,gl[0])
   else:
    count[k]+=1;exc+=1;continue
   assert q in E and abs(q[0]-i)+abs(q[1]-j)==1
   neighbors[q]=neighbors.get(q,0)+1
  assert all(i<=cap for i in count) and all(i<=4 for i in neighbors.values())
  assert len(T)<=cap*len(C)+4*len(E)
  return exc,len(T)-exc,count
 a,b,c=charge(Z,4);d,e,f=charge(G,2)
 return dict(t=list(map(str,t)),s=list(map(str,s)),extras=[list(map(str,q)) for q in C],cells=N*M,excluded=len(E),retained_zero=len(Z),true_five_affine_GP=len(G),local_min_exceptions=a,local_min_GP=d,negative_neighbor_charges=b,negative_neighbor_GP=e,zero_cells=[[i,j,zz] for (i,j),zz in Z.items()],gp_cells=[[i,j,zz] for (i,j),zz in G.items()],power_checks=powchecks)
def run():
 out=[]
 out.append(audit([-1,0,1],[-3,-2,2,3],[[0,0,-5]]))
 assert out[-1]['excluded']==0 and out[-1]['retained_zero']==4 and out[-1]['true_five_affine_GP']==0
 out.append(audit([-2,-1,1,2],[-3,F(-1,2),F(1,2),3],[[0,0,-2]]))
 assert out[-1]['excluded']==0 and out[-1]['retained_zero']==2 and out[-1]['true_five_affine_GP']==2
 rng=random.Random(81452)
 for n in (4,7,12,21):
  for tag in range(10):
   t=sorted(rng.sample(range(-100,101),n));s=sorted(rng.sample(range(-100,101),n))
   C=[]
   # choose actual additional points on selected old sphere, reflecting old
   # contacts about its center (rational). Then add other random labels.
   for _ in range(4):
    i=rng.randrange(n-1);j=rng.randrange(n-1)
    c=[F(t[i]+t[i+1],2),F(s[j]+s[j+1],2),F(1+t[i]*t[i+1]-s[j]*s[j+1],2)]
    p=[F(t[i]),F(0),F(0)] if rng.randrange(2) else [F(0),F(s[j]),F(1)]
    # reflect on rational direction v: c+(p-c)-2((p-c)·v)/(v·v) v.
    v=[F(rng.randrange(-4,5)) for k in range(3)]
    if not any(v):v[0]=F(1)
    diff=[x-y for x,y in zip(p,c)]
    q=[p[k]-2*sum(a*b for a,b in zip(diff,v))*v[k]/sq(v) for k in range(3)]
    if q not in C and q not in [[F(x),F(0),F(0)] for x in t]+[[F(0),F(y),F(1)] for y in s]:C.append(q)
   for _ in range(4):
    q=[F(rng.randrange(-40,41),3) for j in range(3)]
    if q not in C and q not in [[F(x),F(0),F(0)] for x in t]+[[F(0),F(y),F(1)] for y in s]:C.append(q)
   out.append(audit(t,s,C))
 print(json.dumps(dict(records=out,totals={k:sum(r[k] for r in out) for k in ('cells','excluded','retained_zero','true_five_affine_GP','local_min_exceptions','local_min_GP','negative_neighbor_charges','negative_neighbor_GP','power_checks')}),sort_keys=True,separators=(',',':')))
 print('PASS',len(out))
if __name__=='__main__':run()

