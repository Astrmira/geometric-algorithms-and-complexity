from fractions import Fraction as F
from itertools import combinations,permutations
from functools import cmp_to_key
from math import lcm
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(s,a):return tuple(s*x for x in a)
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def sign(x):return (x>0)-(x<0)
def solve(A,b):
 A=[list(a)+[v] for a,v in zip(A,b)];n=len(A)
 for i in range(n):
  j=next((j for j in range(i,n)if A[j][i]),None);assert j is not None
  A[i],A[j]=A[j],A[i];d=A[i][i];A[i]=[x/d for x in A[i]]
  for j in range(n):
   if j==i:continue
   d=A[j][i];A[j]=[x-d*y for x,y in zip(A[j],A[i])]
 return [r[-1] for r in A]
def det(a):
 a=[list(r) for r in a];n=len(a);prev=1;sg=1
 for k in range(n-1):
  i=next((i for i in range(k,n) if a[i][k]),None)
  if i is None:return 0
  if i!=k:a[k],a[i]=a[i],a[k];sg=-sg
  p=a[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=a[i][j]*p-a[i][k]*a[k][j];assert v%prev==0; a[i][j]=v//prev
  for i in range(k+1,n):a[i][k]=0
  prev=p
 return sg*a[-1][-1]
def normal(A):
 return tuple((-1)**j*det([[a[k] for k in range(5) if k!=j] for a in A]) for j in range(5))
def cyc(q):
 i=q.index(min(q));q=q[i:]+q[:i];return tuple(min(q,[q[0]]+q[:0:-1]))
def polar_order(V,points):
 a=cross(V,(F(1),F(0),F(0)))
 if not any(a):a=cross(V,(F(0),F(1),F(0)))
 b=cross(V,a)
 xy={j:(dot(w,a),dot(w,b))for j,w in points.items()}
 def half(p):return 0 if p[1]>0 or (p[1]==0 and p[0]>0) else 1
 def cmp(i,j):
  u,v=xy[i],xy[j]
  h=half(u)-half(v)
  if h:return sign(h)
  z=u[0]*v[1]-u[1]*v[0];assert z
  return -sign(z)
 return cyc(sorted(xy,key=cmp_to_key(cmp)))
Q0=[(1054093,608581,430331),(-1054093,608581,430331),(0,-1217161,430331),(0,0,-1290994),(0,0,0)]
orig=[]
for pos in Q0:
 x=tuple(F(t,10**6) for t in pos);d=1+dot(x,x)
 orig.append(tuple(2*a/d for a in x)+((d-2)/d,))
assert all(dot(p,p)==1 for p in orig)
M=[[0,910,90,-173,-827],[896,0,104,-312,-688],[382,618,0,-817,-183],[824,176,-863,0,-137],[444,-443,556,-557,0]]
assert all(sum(M[i])==0 and M[i][i]==0 for i in range(5))
V=[];B=[]
for i,p in enumerate(orig):
 b=[F(M[i][j],1000)/dot(sub(p,q),sub(p,q)) if i!=j else F(0)for j,q in enumerate(orig)]
 b[i]=-sum(b);B.append(b)
 v=tuple(sum(b[j]*orig[j][k] for j in range(5))for k in range(4))
 assert dot(v,p)==0 and any(v);V.append(v)
# Select a rational stereographic pole near macro0 along its tangent.
t=F(1,4);z=t*t*dot(V[0],V[0]);q=add(mul((1-z)/(1+z),orig[0]),mul(2*t/(1+z),V[0]))
assert dot(q,q)==1
A=[(F(1),)+p for p in orig]
lam=solve(list(map(list,zip(*A))),[F(1),*q])
assert sum(lam)==1
pairweights=[]
for i,j in combinations(range(5),2):
 J=[k for k in range(5) if k not in [i,j]]
 w=cross([B[i][k]for k in J],[B[j][k]for k in J])
 assert all(x>0 for x in w) or all(x<0 for x in w)
 if w[0]<0:w=mul(-1,w)
 assert sum(a*lam[k]for a,k in zip(w,J))>0
 pairweights.append([i,j,min(float(z/max(w)) for z in w)])
# rational Householder q->north pole; stereographic site and tangent derivative.
r=sub(q,(F(0),F(0),F(0),F(1)))
def rotate(p):return sub(p,mul(2*dot(p,r)/dot(r,r),r))
p=[];v=[]
for a,b in zip(orig,V):
 a=rotate(a);b=rotate(b)
 p.append(tuple(x/(1-a[-1])for x in a[:3]))
 v.append(tuple((x*(1-a[-1])+y*b[-1])/(1-a[-1])**2 for x,y in zip(b[:3],a[:3])))
W={};macro_signs=0
for i,j in combinations(range(5),2):
 d=sub(p[j],p[i]);a=v[i];b=v[j]
 den=dot(d,cross(a,b));assert den
 w=mul(1/den,add(mul(dot(d,d)/2,cross(a,b)),mul(dot(d,b),cross(d,a))))
 assert dot(w,a)==0 and dot(sub(w,d),b)==0 and dot(w,d)==dot(d,d)/2
 for k in range(5):
  h=sub(p[k],p[i]);s=dot(h,h)-2*dot(w,h)
  assert s==0 if k in [i,j] else s>0
  macro_signs+=1
 W[i,j]=w;W[j,i]=sub(w,d)
orders=[polar_order(v[i],{j:W[i,j] for j in range(5) if j!=i})for i in range(5)]
parts=[tuple(sorted([tuple(sorted([o[0],o[2]])),tuple(sorted([o[1],o[3]]))]))for o in orders]
expected=[]
for i in range(5):
 expected.append(tuple(sorted([tuple(j for j in range(5)if M[i][j]>0),tuple(j for j in range(5)if M[i][j]<0)])))
assert parts==expected
allcycs=set(cyc(list(q))for q in permutations(range(5)))
assert len(allcycs)==12
compatible=[q for q in allcycs if all(cyc([j for j in q if j!=i])==orders[i]for i in range(5))]
assert not compatible

from collections import Counter
from itertools import combinations
C=Counter()
def tangent_centers(p,v):
 W={}
 for i,j in combinations(range(len(p)),2):
  d=sub(p[j],p[i]);a=v[i];b=v[j];den=dot(d,cross(a,b))
  if not den:return None
  w=mul(1/den,add(mul(dot(d,d)/2,cross(a,b)),mul(dot(d,b),cross(d,a))))
  assert dot(w,a)==0 and dot(sub(w,d),b)==0 and dot(w,d)==dot(d,d)/2
  for k in range(len(p)):
   h=sub(p[k],p[i]);s=dot(h,h)-2*dot(w,h)
   if k in [i,j]:
    assert s==0
   elif s<=0:return None
  W[i,j]=w;W[j,i]=sub(w,d)
 return W
def rotbank(p,v,W):
 return [polar_order(v[i],{j:W[i,j]for j in range(len(p))if j!=i})for i in range(len(p))]
def pocket(p,v,W,i):
 V=v[i];VV=dot(V,V)
 xy=[sub(p[j],p[i])for j in range(len(p))if j!=i]
 ns=[sub(d,mul(dot(d,V)/VV,V))for d in xy];bound=[dot(d,d)/2 for d in xy]
 # Projected two boundary lines at a true vertex.
 u=cross(V,(F(1),F(0),F(0)))
 if not any(u):u=cross(V,(F(0),F(1),F(0)))
 z=cross(V,u)
 for j,k in combinations(range(len(xy)),2):
  a,b=ns[j],ns[k]
  D=dot(a,u)*dot(b,z)-dot(a,z)*dot(b,u)
  if not D:continue
  g=(bound[j]*dot(b,z)-bound[k]*dot(a,z))/D
  h=(dot(a,u)*bound[k]-dot(b,u)*bound[j])/D
  X=add(mul(g,u),mul(h,z))
  if not all(dot(X,d)<=lim for d,lim in zip(ns,bound)):continue
  A0=add(a,b)
  maxima=max([F(0)]+[dot(A0,W[i,j])for j in range(len(p))if j!=i])
  z0=dot(A0,X)
  if not z0>maxima:continue
  eta=(z0-maxima)/(2*z0);assert 0<eta<1
  P0=mul(1-eta,X)
  assert all(dot(P0,d)<lim for d,lim in zip(ns,bound))
  A=mul(VV/(2*dot(A0,P0)),A0);B=cross(V,P0);C0=mul(-1,P0)
  assert dot(A,P0)==VV/2 and dot(B,P0)==0 and dot(C0,P0)<0 and any(B)
  assert all(VV-2*dot(A,W[i,j])>0 for j in range(len(p))if j!=i)
  return P0,A,B,C0
 raise AssertionError('no pocket')
def substage(p,v,W,children,label):
 m=len(p);newp=[];newv=[];parents=[]
 local=[pocket(p,v,W,i)for i in range(m)]
 allorders=rotbank(p,v,W)
 for exponent in [4,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024]:
  d=F(1,2**exponent)
  ts=[d*F(2*j-children+1,2)for j in range(children)]
  # Exact limiting near-pocket pair centers and positivity at all parent sample centers.
  valid=True
  for i,(P0,A,B,C0) in enumerate(local):
   V=v[i];VV=dot(V,V);u=cross(V,(F(1),F(0),F(0)))
   if not any(u):u=cross(V,(F(0),F(1),F(0)))
   z=cross(V,u)
   for j,k in combinations(ts,2):
    M=add(B,mul(2*(j+k),C0));N=sub(A,mul(j*j+4*j*k+k*k,C0))
    den=dot(M,u)*dot(N,z)-dot(M,z)*dot(N,u)
    if not den:valid=False;break
    Wlim=add(mul(-dot(M,z)*VV/(2*den),u),mul(dot(M,u)*VV/(2*den),z))
    assert dot(M,Wlim)==0 and dot(N,Wlim)==VV/2
    if not dot(Wlim,C0)<0:valid=False;break
    if any(dot(sub(q,p[i]),sub(q,p[i]))-2*dot(Wlim,sub(q,p[i]))<=0 for h,q in enumerate(p)if h!=i):valid=False;break
   if not valid:break
   # |t|<=delta*children bounds variation F''-2A by 6|t|B+12t²C.
   T=d*children
   for j in range(m):
    if j==i:continue
    w=W[i,j]
    if VV-2*dot(A,w)<=6*T*abs(dot(B,w))+12*T*T*abs(dot(C0,w)):valid=False;break
   if not valid:break
  if valid:break
 else:raise AssertionError('local arc interval')
 for ep in [8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024]:
  eps=F(1,2**ep);newp=[];newv=[];parents=[]
  for i,(P0,A,B,C0) in enumerate(local):
   for t in ts:
    f=add(add(mul(t*t,A),mul(t**3,B)),mul(t**4,C0))
    fp=add(add(mul(2*t,A),mul(3*t*t,B)),mul(4*t**3,C0))
    newp.append(add(add(p[i],mul(eps*t,v[i])),mul(eps*eps,f)))
    newv.append(add(v[i],mul(eps,fp)));parents.append(i)
  Wnew=tangent_centers(newp,newv)
  if Wnew is None:continue
  neworders=rotbank(newp,newv,Wnew)
  good=True
  for k,order in enumerate(neworders):
   own=parents[k]
   parent_seq=[parents[a] for a in order]
   comp=[a for i,a in enumerate(parent_seq)if a!=parent_seq[i-1]]
   # For children>=2 the own-parent group occurs once, as every other parent once.
   if len(comp)!=m or len(set(comp))!=m:good=False;break
   comp=cyc([q for q in comp if q!=own])
   if comp!=allorders[own]:good=False;break
  if good:break
 else:raise AssertionError('literal lifted tangent centers')
 n=len(newp)
 C['substitution_stocks']+=1;C['macro_labels']+=n;C['strict_all_pair_tangent_spheres']+=n*(n-1)//2
 C['macro_power_checks']+=n*n*(n-1)//2;C['parent_pockets']+=m;C['literal_inherited_block_rotations']+=n
 C['max_local_arc_exponent']=max(C['max_local_arc_exponent'],exponent);C['max_substitution_exponent']=max(C['max_substitution_exponent'],ep)
 print(label,json.dumps(dict(parents=m,children=children,sites=n,all_pair_spheres=n*(n-1)//2,local_arc_exp=exponent,micro_exp=ep),sort_keys=True),flush=True)
 return newp,newv,Wnew,parents

def simplify(p,v,W):
 orders=rotbank(p,v,W)
 def roundx(x,b):
  x=x*(1<<b)
  return F((2*x.numerator+x.denominator)//(2*x.denominator),1<<b)
 for bits in [32,48,64,96,128,192,256,384,512,768]:
  pp=[tuple(roundx(x,bits)for x in q)for q in p];vv=[tuple(roundx(x,bits)for x in q)for q in v]
  w=tangent_centers(pp,vv)
  if w is not None and rotbank(pp,vv,w)==orders:
   C['dyadic_simplifications']+=1;C['max_simplification_bits']=max(C['max_simplification_bits'],bits)
   return pp,vv,w
 raise AssertionError('simplification')

# Two actual substitution rounds from the non-common cyclic order base.
p,v,W=simplify(p,v,W)
p1,v1,W1,par1=substage(p,v,W,2,'level1')
p1,v1,W1=simplify(p1,v1,W1)
p2,v2,W2,par2=substage(p1,v1,W1,2,'level2')
p2,v2,W2=simplify(p2,v2,W2)
# Independent ternary branching example.
p3,v3,W3,par3=substage(p,v,W,3,'level1_ternary')
p3,v3,W3=simplify(p3,v3,W3)
# Physical actual finite paired rank-one stocks: check every full pair+pair support at each refined macro stage.
for pp,vv,label in [(p1,v1,'physical10macros'),(p2,v2,'physical20macros'),(p3,v3,'physical15macros')]:
 n=len(pp)
 for ep in [20,40,60,80,120,160,240,320,480,640,960,1280,1920]:
  eps=F(1,2**ep);rows=[]
  for q,u in zip(pp,vv):
   for s in [-1,1]:
    x=add(q,mul(s*eps,u));row=(F(1),)+x+(dot(x,x),);den=lcm(*(t.denominator for t in row))
    rows.append(tuple(int(t*den)for t in row))
  good=True
  for i,j in combinations(range(n),2):
   I=(2*i,2*i+1,2*j,2*j+1);z=normal([rows[a]for a in I])
   if z[4]<0:z=mul(-1,z)
   if not z[4]:good=False;break
   vals=[dot(z,row)for row in rows]
   if any((a!=0 if k in I else a<=0)for k,a in enumerate(vals)):good=False;break
  if good:break
 else:raise AssertionError(label)
 C['physical_paired_stocks']+=1;C['physical_sites_total']+=2*n
 C['strict_actual_2plus2_pair_facets']+=n*(n-1)//2
 C['physical_support_signs']+=2*n*n*(n-1)//2
 C['max_physical_micro_exponent']=max(C['max_physical_micro_exponent'],ep)
 print(label,ep,flush=True)
print(json.dumps(dict(C),sort_keys=True))
