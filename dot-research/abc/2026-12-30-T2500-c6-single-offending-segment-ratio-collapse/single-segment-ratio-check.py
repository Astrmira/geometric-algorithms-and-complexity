#!/usr/bin/env python3
from itertools import combinations
from fractions import Fraction as F
from random import Random
from collections import Counter
from math import gcd
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det3(A):
 a,b,c=A;return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def minor4(A):
 a,b,c,d=A;I=[(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]
 x=[a[i]*b[j]-a[j]*b[i]for i,j in I];y=[c[i]*d[j]-c[j]*d[i]for i,j in I]
 return x[0]*y[5]-x[1]*y[4]+x[2]*y[3]+x[3]*y[2]-x[4]*y[1]+x[5]*y[0]
def normal5(R):
 B=[[p[j]-R[0][j]for j in range(5)]for p in R[1:]]
 return tuple((-1)**j*minor4([[r[l]for l in range(5)if l!=j]for r in B])for j in range(5))
def main():
 rng=Random(134917);P=[(0,0),(1,0),(4,0),(9,0),(17,0),(0,2),(0,5),(0,11),(0,23)];n=len(P);M=4;D=2**20;U=2**18;dy=37;S=U*D*D;u=rng.sample(range(-U//8,U//8),n)
 def A(i,t):
  x,y=P[i];X=D*x+t;Y=D*y+dy*t;v=u[i]
  return (D*(U*X+v),D*(U*Y+dy*v),U*X*X+2*v*X,U*X*Y+v*(Y+dy*X),U*Y*Y+2*v*dy*Y)
 O=[A(i,t)for i in range(n)for t in range(1,M+1)]
 C=[A(i,t)for i in range(n)for t in (0,M+1)]
 for i,j in combinations(range(n),2):
  x,y=P[i];X,Y=P[j];a,b=X-x,Y-y;c,d=-b,a
  p=(S*(x+X)//2,S*(y+Y)//2,S*(x+X)**2//4,S*(x+X)*(y+Y)//4,S*(y+Y)**2//4);C.append(p)
  K=2+max([2*abs(c)//abs(a)+1 for z in [0]if a]+[2*abs(d)//abs(b)+1 for z in [0]if b]+[1])
  for sig in (-1,1):
   C.append(tuple(v+S*z for v,z in zip(p,[0,0,K*a*a+sig*2*a*c,K*a*b+sig*(a*d+b*c),K*b*b+sig*2*b*d])))
 C=sorted(set(C))
 R=[A(i,0)for i in range(4)];B=[[1,p[0],p[1]]for p in R];lam=[(-1)**i*det3([r for j,r in enumerate(B)if j!=i])for i in range(4)]
 w=tuple(sum(lam[i]*R[i][j]for i in range(4))for j in range(5));g=0
 for z in w:g=gcd(g,abs(z))
 w=tuple(z//g for z in w)
 if w[2]<0:w=tuple(-z for z in w)
 assert w[:2]==(0,0) and w[2]>0
 st=Counter();facets={}
 for ids in combinations(range(len(O)),5):
  q=normal5([O[i]for i in ids]);st["all_original_five_tuples"]+=1
  if not any(q):continue
  h=dot(q,O[ids[0]]);pos=neg=False;zeros=[]
  order=list(dict.fromkeys([j for i in ids for j in (i-1,i+1)if 0<=j<len(O)]+list(range(len(O)))))
  for j in order:
   z=dot(q,O[j])-h;st["original_support_signs"]+=1
   if z>0:pos=True
   elif z<0:neg=True
   else:zeros.append(j)
   if pos and neg:break
  if pos and neg:continue
  assert pos or neg
  if neg:q=tuple(-x for x in q);h=-h
  zz=[dot(q,p)-h for p in C];st["center_support_signs"]+=len(C)
  if min(zz)<0:continue
  z=tuple(sorted(zeros));facets[z]=q
  if dot(q,w)<0:assert all(P[j//M][1]==0 for j in z)
 for z,q in facets.items():
  sg=dot(q,w);st["negative_old_original_faces"if sg<0 else "positive_old_original_faces"if sg>0 else "zero_old_original_faces"]+=1
  if sg<0:assert all(P[j//M][1]==0 for j in z)
 # exact designated long-row signs in both directions
 for t in range(1,M+1):
  for a,b,k0 in [(0,1,0),(1,0,0)]:
   h=t*(a+dy*b);q=(-2*D*h*a,-2*D*h*b,D*D*a*a,2*D*D*a*b,D*D*b*b)
   vals=[dot(q,p)+S*h*h for p in O+C]
   assert min(vals)==0 and sum(z==0 for z in vals)==5 and min(vals[len(O):])>0
   st["designated_support_signs"]+=len(vals)
 print(json.dumps({**st,"originals":len(O),"auxiliary_centers":len(C),"old_original_support_faces_dim4":len(facets),"selected_direction_w":list(w)},indent=2))
if __name__=="__main__":main()
