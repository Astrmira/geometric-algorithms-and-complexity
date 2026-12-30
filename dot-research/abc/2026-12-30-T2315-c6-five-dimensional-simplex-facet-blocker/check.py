#!/usr/bin/env python3
from itertools import combinations
from collections import Counter
from random import Random
import json
P=2305843009213693951
def detmod(A):
 A=[list(v%P for v in row) for row in A];n=len(A);d=1
 for j in range(n):
  i=next((i for i in range(j,n)if A[i][j]),None)
  if i is None:return 0
  if i!=j:A[i],A[j]=A[j],A[i];d=-d
  q=A[j][j];d=d*q%P;inv=pow(q,P-2,P)
  for i in range(j+1,n):
   c=A[i][j]*inv%P
   for k in range(j+1,n):A[i][k]=(A[i][k]-c*A[j][k])%P
 return d%P
def minor4(A):
 a,b,c,d=A
 x=[a[i]*b[j]-a[j]*b[i]for i,j in [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]]
 y=[c[i]*d[j]-c[j]*d[i]for i,j in [(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]]
 return x[0]*y[5]-x[1]*y[4]+x[2]*y[3]+x[3]*y[2]-x[4]*y[1]+x[5]*y[0]
def normal5(R):
 A=[[p[j]-R[0][j]for j in range(5)]for p in R[1:]]
 return [(-1)**j*minor4([[r[k]for k in range(5)if k!=j]for r in A])for j in range(5)]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def main():
 rng=Random(451797);st=Counter()
 U=2**24
 for k,M in [(6,5),(7,5),(8,4)]:
  s=sorted(rng.sample(range(-20,40),k));u=rng.sample(range(-U//8,U//8),k)
  for ix in combinations(range(k),5):
   assert detmod([[1,s[i],s[i]**2,u[i],s[i]*u[i]]for i in ix])
   st["row_rank_modular_minors"]+=1
  W=[(i,t)for i in range(k)for t in range(1,M+1)]
  for labels in combinations(W,5):
   C=Counter(i for i,t in labels)
   if max(C.values())>2 or len({t for i,t in labels})==1:continue
   assert len(C)>=3
   A=[[1,s[i],s[i]**2,U*t+u[i],U*t*t+2*t*u[i]]for i,t in labels]
   assert detmod(A)
   st["mixed_contact_modular_minors"]+=1
   st["pattern_"+str(len(C))+"_macros"]+=1
 # Physical stock: horizontal long line, two off-line macros.
 macros=[(i,0)for i in range(1,7)]+[(0,2),(10,7)]
 d=(1,3);M=6
 u=rng.sample(range(-U//8,U//8),len(macros))
 assert all((a[0]-b[0])*d[1]!=(a[1]-b[1])*d[0]for a,b in combinations(macros,2))
 # two guards at (0,0), covariance [[4,+/-1],[+/-1,0]]
 # Exact full support enumeration over every five ORIGINAL interior label tuple.
 successes=[]
 for exp in (7,12,18):
  D=2**exp;scale=U*D*D;orig=[]
  for i,(x,y) in enumerate(macros):
   for t in range(1,M+1):
    X=D*x+t*d[0];Y=D*y+t*d[1];v=u[i]
    orig.append((D*(U*X+v*d[0]),D*(U*Y+v*d[1]),
                 U*X*X+2*v*X*d[0],U*X*Y+v*(X*d[1]+Y*d[0]),U*Y*Y+2*v*Y*d[1]))
  guards=[(0,0,4*scale,sgn*scale,0)for sgn in (-1,1)]
  for t in range(1,M+1):
   # designated horizontal translated line y=delta*t*d[1], exact numerical square
   y0=t*d[1];scores=[D*D*p[4]-2*y0*D*p[1]+y0*y0*scale for p in orig+guards]
   zero={i for i,z in enumerate(scores)if z==0}
   assert min(scores)>=0 and zero==set(i*M+t-1 for i in range(6))
   assert any(normal5([orig[i*M+t-1]for i in ids])!=[0]*5 for ids in combinations(range(6),5))
   st["literal_designated_support_signs"]+=len(scores)
  # independent vertex exposure by squared distance to each exact pre-lift position:
  for i,(x,y) in enumerate(macros):
   for t in range(1,M+1):
    X=D*x+t*d[0];Y=D*y+t*d[1]
    scores=[D*D*(p[2]+p[4])-2*D*(X*p[0]+Y*p[1])+(X*X+Y*Y)*scale for p in orig+guards]
    assert min(scores)>=0 and {j for j,z in enumerate(scores)if z==0}=={i*M+t-1}
    st["literal_vertex_exposure_signs"]+=len(scores)
  valid=[i for i in range(len(orig))if 0<i%M<M-1];before=set();after=set();count=Counter()
  for ids in combinations(valid,5):
   nrm=normal5([orig[i]for i in ids]);count["candidate_tuples"]+=1
   if not any(nrm):count["dependent_tuples"]+=1;continue
   z0=dot(nrm,orig[ids[0]]);pos=neg=False;zero=[]
   # neighbors first to catch invalid candidates early
   order=list(dict.fromkeys([j for i in ids for j in (i-1,i+1)]+list(range(len(orig)))))
   for j in order:
    z=dot(nrm,orig[j])-z0;count["original_exact_signs"]+=1
    if z>0:pos=True
    elif z<0:neg=True
    else:zero.append(j)
    if pos and neg:break
   if pos and neg:continue
   assert pos or neg
   zrs=tuple(sorted(set(zero)))
   assert set(ids).issubset(zrs);before.add(zrs)
   zz=[dot(nrm,g)-z0 for g in guards];count["guard_exact_signs"]+=2
   if (pos and any(z<0 for z in zz))or(neg and any(z>0 for z in zz)):continue
   after.add(zrs+tuple(len(orig)+i for i,z in enumerate(zz)if z==0))
  stats={"delta_power":exp,**count,"before_facets_from_interior_tuples":len(before),"before_simplex":sum(len(z)==5 for z in before),"after_facets_from_interior_tuples":len(after),"after_simplex":sum(len(z)==5 for z in after)}
  successes.append(stats)
  if stats["after_simplex"]==0 and exp>=12:break
 assert successes[-1]["after_simplex"]==0
 print(json.dumps({**st,"mod_prime":P,"physical_banks":successes},indent=2))
if __name__=="__main__":main()
