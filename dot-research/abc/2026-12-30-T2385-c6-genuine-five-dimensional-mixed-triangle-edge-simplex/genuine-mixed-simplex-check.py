#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from math import gcd,lcm
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det3(A):
 a,b,c=A;return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])
def rank(A):
 A=[list(map(F,r))for r in A];r=0
 for j in range(len(A[0])):
  i=next((i for i in range(r,len(A))if A[i][j]),None)
  if i is None:continue
  A[r],A[i]=A[i],A[r];z=A[r][j];A[r]=[x/z for x in A[r]]
  for i in range(r+1,len(A)):
   if A[i][j]:
    z=A[i][j];A[i]=[x-z*y for x,y in zip(A[i],A[r])]
  r+=1
  if r==len(A):break
 return r
def norm(v):
 d=lcm(*(z.denominator for z in map(F,v)));v=[int(z*d)for z in v];g=0
 for z in v:g=gcd(g,abs(z))
 if not g:return None
 v=[z//g for z in v]
 return tuple(-z for z in v)if next(z for z in v if z)<0 else tuple(v)
def main():
 s=list(map(F,[0,1,4,13,37,101]));u=list(map(F,['1273/32768','123/4096','-887/16384','665/32768','359/32768','-2043/65536']));k=6;M=9;D=2**18;tau=F(1,10**30)
 def A(i,t):return (s[i],t+u[i],s[i]**2,s[i]*(t+u[i]),t*t+2*t*u[i])
 O=[A(i,t)for i in range(k)for t in range(1,M+1)];L=[(i,t)for i in range(k)for t in range(1,M+1)]
 C=[A(i,t)for i in range(k)for t in (0,M+1)]
 for i,j in combinations(range(k),2):
  x=(s[i]+s[j])/2;v=s[j]-s[i];K=F(2+i+j,2)
  C.extend([(x,0,x*x,0,0),(x,0,x*x+K*v*v,v*v*D,0),(x,0,x*x+K*v*v,-v*v*D,0)])
 C=sorted(set(C));G={tuple(int(i==j)for i in range(5))for j in range(5)}
 for x,y in combinations(C,2):
  w=norm([a-b for a,b in zip(x,y)])
  if w:G.add(w)
 chosen=None
 for ids in combinations([(i,r)for i in range(k)for r in (0,1)],4):
  R=[A(*z)for z in ids];B=[[1,p[0],p[1]]for p in R];lam=[(-1)**j*det3([B[i]for i in range(4)if i!=j])for j in range(4)]
  w=norm([sum(lam[i]*R[i][j]for i in range(4))for j in range(5)])
  if w:G.add(w)
  if ids==((0,0),(1,0),(2,0),(3,0)):chosen=w
 G=sorted(G);assert chosen==(0,0,1211629568,-4731305,0)
 def auxeval(q,h):
  v=[dot(q,p)+h for p in C];g=[dot(q,w)for w in G]
  return min(v)-tau*sum(abs(x)for x in g),v,g
 origsigns=centersigns=zterms=0
 # designated row facets all preserved, original vertices strictly exposed.
 for t in range(1,M+1):
  q=(0,-2*t,0,0,1);h=F(t*t)
  v=[dot(q,p)+h for p in O];assert min(v)==0 and {l for l,z in zip(L,v)if z==0}=={(i,t)for i in range(k)}
  assert rank([[1,*A(i,t)]for i in range(k)])==5
  m,y,g=auxeval(q,h);assert m>0
  origsigns+=len(v);centersigns+=len(y);zterms+=len(g)
 for i,t in L:
  q=(-2*s[i],-2*t,1,0,1);h=s[i]**2+t*t
  v=[dot(q,p)+h for p in O];assert min(v)==0 and {l for l,z in zip(L,v)if z==0}=={(i,t)}
  m,y,g=auxeval(q,h);assert m>0
  origsigns+=len(v);centersigns+=len(y);zterms+=len(g)
 # frozen exact offending normal, no root search required
 a=F(41775935104321623997444270829893535703112402048,9331125373015948837103522785579767653342935462497984393)
 q0=list(map(F,['-22742055/94369447936','-20107882/2879927','0','0','1']));h0=F('35342520377/2949045248')
 q1=list(map(F,['-15284381513757561/3489404706881536','49162863525/26622045188','4731305/1211629568','1','0']));h1=F('-4895490461228925/872351176720384')
 q=[x+a*y for x,y in zip(q0,q1)];h=h0+a*h1
 ov=[dot(q,p)+h for p in O];T=((0,3),(2,4),(5,4))
 assert all(z==0 if l in T else z>0 for l,z in zip(L,ov))
 m,cv,gv=auxeval(q,h);assert m==0
 ci=min(range(len(C)),key=lambda j:cv[j]);assert cv.count(cv[ci])==1
 assert ci==41 and [g for g,z in zip(G,gv)if z==0]==[chosen]
 shift=tuple(-tau*sum((1 if z>0 else -1 if z<0 else 0)*g[j]for g,z in zip(G,gv))for j in range(5))
 ends=[tuple(C[ci][j]+shift[j]+tau*sg*chosen[j]for j in range(5))for sg in (-1,1)]
 assert all(dot(q,p)+h==0 for p in ends)
 S=[A(*l)for l in T]+ends;assert rank([[1,*p]for p in S])==5
 print(json.dumps({"originals":len(O),"centers":len(C),"generators":len(G),"designated_and_vertex_original_signs":origsigns,"designated_and_vertex_center_signs":centersigns,"designated_and_vertex_zonotope_support_terms":zterms,"simplex_original_contacts":T,"simplex_auxiliary_center":ci,"simplex_edge_generator":chosen,"simplex_exact_homogeneous_rank":5,"offending_original_signs":len(ov),"offending_center_signs":len(cv),"offending_segment_signs":len(gv),"smallest_positive_original_score":str(min(z for z in ov if z>0)),"unique_center_gap":str(min(z-cv[ci]for z in cv if z>cv[ci])),"nonzero_segment_min":str(min(abs(z)for z in gv if z)),"exact_root":str(a)},indent=2))
if __name__=="__main__":main()
