#!/usr/bin/env python3
from itertools import combinations
from collections import Counter
from random import Random
from math import gcd
import json
def minor4(A):
 a,b,c,d=A;I=[(0,1),(0,2),(0,3),(1,2),(1,3),(2,3)]
 x=[a[i]*b[j]-a[j]*b[i]for i,j in I];y=[c[i]*d[j]-c[j]*d[i]for i,j in I]
 return x[0]*y[5]-x[1]*y[4]+x[2]*y[3]+x[3]*y[2]-x[4]*y[1]+x[5]*y[0]
def normal5(R):
 A=[[p[j]-R[0][j]for j in range(5)]for p in R[1:]]
 return tuple((-1)**j*minor4([[r[k]for k in range(5)if k!=j]for r in A])for j in range(5))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det3(A):
 a,b,c=A
 return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def primitive(v):
 q=0
 for x in v:q=gcd(q,abs(x))
 if not q:return None
 z=tuple(x//q for x in v)
 return tuple(-x for x in z)if next(x for x in z if x)<0 else z
def main():
 rng=Random(2157901);macros=[(i,0)for i in range(1,7)]+[(0,2)];n=len(macros);M=6;D=2**18;U=2**24;scale=U*D*D;d=(1,3);u=rng.sample(range(-U//8,U//8),n)
 def A(i,t):
  x,y=macros[i];X=D*x+t*d[0];Y=D*y+t*d[1];v=u[i]
  return (D*(U*X+v*d[0]),D*(U*Y+v*d[1]),U*X*X+2*v*X*d[0],U*X*Y+v*(X*d[1]+Y*d[0]),U*Y*Y+2*v*Y*d[1])
 orig=[A(i,t)for i in range(n)for t in range(1,M+1)]
 centers=[A(i,t)for i in range(n)for t in (0,M+1)]
 for i,j in combinations(range(n),2):
  x,y=macros[i];X,Y=macros[j];a,b=X-x,Y-y;c,dn=-b,a
  vec=(scale*(x+X)//2,scale*(y+Y)//2,scale*(x+X)**2//4,scale*(x+X)*(y+Y)//4,scale*(y+Y)**2//4)
  centers.append(vec)
  C=3+(2*abs(a)//abs(b)if b else 0)
  for sg in (-1,1):
   k11=C*a*a+sg*2*a*c;k12=C*a*b+sg*(a*dn+b*c);k22=C*b*b+sg*2*b*dn
   centers.append(tuple(vec[l]+scale*k for l,k in enumerate([0,0,k11,k12,k22])))
 centers=sorted(set(centers));st=Counter()
 gens={tuple(int(i==j)for i in range(5))for j in range(5)}
 for a,b in combinations(centers,2):
  w=primitive(tuple(x-y for x,y in zip(a,b)))
  if w:gens.add(w)
 W=[(i,r)for i in range(n)for r in (0,1)]
 for ids in combinations(W,4):
  R=[A(i,r)for i,r in ids];mat=[[1,p[0],p[1]]for p in R]
  lam=[(-1)**j*det3([mat[k]for k in range(4)if k!=j])for j in range(4)]
  assert any(lam) # generic physical mean bank
  assert all(sum(lam[i]*mat[i][j]for i in range(4))==0 for j in range(3))
  v=tuple(sum(lam[i]*R[i][j]for i in range(4))for j in range(5))
  assert v[:2]==(0,0);w=primitive(v)
  if w:gens.add(w)
  for t0 in [1,2,M-1]:
   S=[A(i,r+t0)for i,r in ids]
   assert tuple(sum(lam[i]*S[i][j]for i in range(4))for j in range(5))==v
   st["exact_translation_identity_checks"]+=5
   if not w:
    assert not any(sum(lam[i]*S[i][j]for i in range(4))for j in range(5))
  st["all_macro_offset_patterns"]+=1
 gens=sorted(gens)
 # Integer support denominator for tiny centered Z.
 thresholds=[]
 for t in range(1,M+1):
  y0=t*3;nn=(0,-2*y0*D,0,0,D*D);c=y0*y0*scale
  row=[dot(nn,p)+c for p in orig]
  assert min(row)>=0 and {j for j,z in enumerate(row)if z==0}=={i*M+t-1 for i in range(6)}
  assert any(normal5([orig[i*M+t-1]for i in I])!=[0]*5 for I in combinations(range(6),5))
  m=min(dot(nn,p)+c for p in centers);assert m>0
  S=sum(abs(dot(nn,g))for g in gens);thresholds.append(2*S//m+1)
  st["literal_designated_center_signs"]+=len(centers)
 # Preserve all original strict vertex supports as well.
 for i,(x,y) in enumerate(macros):
  for t in range(1,M+1):
   X=D*x+t;Y=D*y+3*t;nn=(-2*D*X,-2*D*Y,D*D,0,D*D);c=(X*X+Y*Y)*scale
   row=[dot(nn,p)+c for p in orig];assert min(row)>=0 and {j for j,z in enumerate(row)if z==0}=={i*M+t-1}
   m=min(dot(nn,p)+c for p in centers);assert m>0
   S=sum(abs(dot(nn,g))for g in gens);thresholds.append(2*S//m+1)
   st["literal_vertex_center_signs"]+=len(centers)
 T=max(thresholds)+1
 # Exact all five-original support candidates; use full G support min(C)-sum abs/T.
 # This is an actual physical check, not an exhaustive mixed-aux vertex listing.
 before=set();after=set();phase=Counter()
 for ids in combinations(range(len(orig)),5):
  nn=normal5([orig[i]for i in ids]);phase["all_five_original_tuples"]+=1
  if not any(nn):phase["dependent_tuples"]+=1;continue
  h=dot(nn,orig[ids[0]]);pos=neg=False;zero=[]
  order=list(dict.fromkeys([j for i in ids for j in (i-1,i+1)if 0<=j<len(orig)]+list(range(len(orig)))))
  for j in order:
   z=dot(nn,orig[j])-h;phase["original_support_signs"]+=1
   if z>0:pos=True
   elif z<0:neg=True
   else:zero.append(j)
   if pos and neg:break
  if pos and neg:continue
  assert pos or neg
  if neg:nn=tuple(-x for x in nn);h=-h
  zrs=tuple(sorted(set(zero)));before.add(zrs)
  m=min(dot(nn,p)-h for p in centers);phase["center_support_signs"]+=len(centers)
  if m<0:continue
  S=sum(abs(dot(nn,g))for g in gens);phase["exact_zonotope_support_terms"]+=len(gens)
  if m*T<S:continue
  # strict aux gap means exact original-only facet
  if m*T>S:
   after.add(zrs);assert len(zrs)>5
  else:phase["candidate_aux_ties"]+=1
 print(json.dumps({**st,**phase,"macros":n,"suffix":M,"auxiliary_centers":len(centers),"zonotope_generators":len(gens),"tau_denominator":T,"before_facets":len(before),"before_simplex":sum(len(z)==5 for z in before),"after_original_facets":len(after),"after_original_simplex":sum(len(z)==5 for z in after)},indent=2))
if __name__=="__main__":main()
