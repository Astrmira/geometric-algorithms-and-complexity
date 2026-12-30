#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
import math,json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(s,a):return tuple(s*x for x in a)
def section(U,v):
 assert dot(U,v)==0
 z=dot(v,v);return mul(F(1,1)/(1+z),add(mul(1-z,U),mul(2,v)))
def row(p):
 p=(F(1),)+tuple(p);d=math.lcm(*[x.denominator for x in p]);r=[int(x*d)for x in p];g=math.gcd(*r);return tuple(x//g for x in r)
def det(A):
 a=[list(x)for x in A];n=len(a);d=1;s=1
 for i in range(n-1):
  k=next((k for k in range(i,n)if a[k][i]),None)
  if k is None:return 0
  if k!=i:a[k],a[i]=a[i],a[k];s=-s
  p=a[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    x=a[j][k]*p-a[j][i]*a[i][k];assert x%d==0;a[j][k]=x//d
  d=p
 return s*a[-1][-1]
def fdet(A):
 rows=[];D=1
 for row0 in A:
  d=math.lcm(*(F(x).denominator for x in row0));D*=d;rows.append([int(d*x)for x in row0])
 return F(det(rows),D)
def cof(R,I):
 A=[R[i]for i in I]
 return tuple((-1)**j*det([[r[l]for l in range(5)if l!=j]for r in A])for j in range(5))
def solve_bary(pts,q):
 A=[[F(1)]*3]+[[p[t]for p in pts]for t in range(2)]
 d=fdet(A);assert d;out=[];rhs=(F(1),*q)
 for i in range(3):
  B=[r[:]for r in A]
  for j in range(3):B[j][i]=rhs[j]
  out.append(fdet(B)/d)
 assert all(x>0 for x in out) and sum(out)==1
 y=tuple(sum(w*p[t]for w,p in zip(out,pts))for t in range(4))
 assert y[:2]==q
 return y,out
s,c=F(3,5),F(4,5)
A=(-s,c,F(0),F(0));B=(F(0),F(1),F(0),F(0));C=(s,c,F(0),F(0))
D=(F(0),F(0),F(-1),F(0));E=(F(0),F(0),F(-4,5),F(3,5))
q=tuple((A[t]+B[t]+C[t])/3 for t in range(2))
def check(m,e):
 eps=F(1,2**e);delta=eps
 ac=[(-1-4*p*(p+1),4*m+8*m*p)for p in range(m)]
 cc=[(-4*p*p,8*m*p)for p in range(m+1)]
 bx=[(F(l),F(l*(m-l),1)/(2*s*(m+1)))for l in range(m+1)]
 P=[section(A,(F(0),F(0),eps*a/2,eps*b/2))for a,b in ac]
 offB=len(P);P.extend(section(B,(delta*x/2,F(0),delta*eps*z/2,F(0)))for x,z in bx)
 offC=len(P);P.extend(section(C,(F(0),F(0),eps*a/2,eps*b/2))for a,b in cc)
 P.extend([D,E])
 assert len(P)==3*m+4 and len(set(P))==len(P) and all(dot(p,p)==1 for p in P)
 R=[row(p)for p in P];stats={"m":m,"vertices":len(P),"epsilon_exponent":e}
 lines=set();facets=set();sections=set();signs=events=slopes=projections=0
 for j in range(2*m):
  p=j//2;r=(j+1)//2
  a,b=ac[p];cc0,d=cc[r]
  assert b-d in (4*m,-4*m)
  for l in range(1,m+1):
   X=F(2*l-m-1,1)/(2*s*(m+1));t=(2*s*X-a+cc0)/(b-d)
   assert F(j,2*m)<t<F(j+1,2*m)
   assert all(a+b*t>a0+b0*t for i,(a0,b0) in enumerate(ac) if i!=p)
   assert all(cc0+d*t>a0+b0*t for i,(a0,b0) in enumerate(cc) if i!=r)
   G=[x*X+z for x,z in bx]
   assert G[l-1]==G[l]==max(G) and sum(z==max(G) for z in G)==2
   events+=1;slopes+=len(ac)+len(cc)+len(bx)-4
   I=(p,offB+l-1,offB+l,offC+r);assert I not in facets;facets.add(I)
   n=cof(R,I);assert any(n)
   z=[dot(n,R[i])for i in range(len(R))]
   assert all(z[i]==0 for i in I)
   # Fix sign as outward spatial normal with positive z coefficient.
   if n[3]<0:n=tuple(-v for v in n);z=[-v for v in z]
   assert n[3]>0
   if not all(z[i]<0 for i in range(len(R))if i not in I):return None
   t0=F(n[4],n[3])
   if not F(j,2*m)<t0<F(j+1,2*m):return None
   signs+=len(R)-4
   end1,w1=solve_bary([P[I[0]],P[I[1]],P[I[3]]],q)
   end2,w2=solve_bary([P[I[0]],P[I[2]],P[I[3]]],q)
   assert end1!=end2
   mid=mul(F(1,2),add(end1,end2))
   L=(F(n[4],n[3]),-(F(n[0])+n[1]*q[0]+n[2]*q[1])/n[3])
   assert all(x[2]+L[0]*x[3]==L[1]for x in (end1,end2,mid))
   assert L not in lines;lines.add(L)
   sections.add((end1,end2))
   projections+=2
   # Midpoint has four positive coefficients in the actual tetrahedron.
   assert all(v>0 for v in ((w1[0]+w2[0])/2,w1[1]/2,w2[1]/2,(w1[2]+w2[2])/2))
 assert len(facets)==len(lines)==len(sections)==2*m*m
 stats.update(ideal_envelope_events=events,strict_ideal_competitors=slopes,actual_tetrahedra=len(facets),
              actual_strict_support_signs=signs,positive_triangle_projections=projections,
              distinct_section_edge_lines=len(lines))
 return stats
if __name__=="__main__":
 out=[]
 for m in (1,2,3,5,8,12,20,32):
  for e in (28,40,56):
   d=check(m,e)
   if d:break
  else:raise AssertionError(("scale",m))
  print("CHECK",json.dumps(d,sort_keys=True),flush=True);out.append(d)
 print(json.dumps(out,indent=2,sort_keys=True))
