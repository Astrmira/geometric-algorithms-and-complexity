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
t=F(1,100);z=t*t*dot(V[0],V[0]);q=add(mul((1-z)/(1+z),orig[0]),mul(2*t/(1+z),V[0]))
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
# Literal 10-vertex rational polytope, every whole-pair plus whole-pair facet.
for exp in [6,10,14,18,24,32,40]:
 e=F(1,2**exp);rows=[]
 for a,b in zip(p,v):
  for s in [-1,1]:
   x=add(a,mul(s*e,b))
   row=(F(1),)+x+(dot(x,x),);den=lcm(*(t.denominator for t in row))
   rows.append(tuple(int(t*den) for t in row))
 facets=set();good=True
 for I in combinations(range(10),4):
  n=normal([rows[j]for j in I])
  if not any(n):continue
  vals=[dot(n,row)for row in rows]
  if any(x<0 for x in vals) and any(x>0 for x in vals):continue
  if len([x for x in vals if not x])!=4:good=False;break
  facets.add(I)
 if not good:continue
 if not all((2*i,2*i+1,2*j,2*j+1)in facets for i,j in combinations(range(5),2)):continue
 assert len(facets)==10*(10-3)//2
 rotations=[]
 for i in range(5):
  pair={2*i,2*i+1}
  G={j:set()for j in range(10)if j not in pair}
  for f in facets:
   if pair<=set(f):
    a,b=set(f)-pair;G[a].add(b);G[b].add(a)
  assert all(len(z)==2 for z in G.values())
  start=min(G);path=[start];prev=-1;cur=start
  while True:
   nxt=min(G[cur]-{prev})
   if nxt==start:break
   assert nxt not in path;path.append(nxt);prev,cur=cur,nxt
  assert len(path)==8
  groups=[x//2 for x in path]
  compressed=[x for j,x in enumerate(groups)if x!=groups[j-1]]
  assert len(compressed)==4 and len(set(compressed))==4
  rotations.append(cyc(compressed))
 if rotations!=orders:continue
 break
else:raise AssertionError('literal paired link cycle')
print(json.dumps(dict(macro_tangent_spheres=10,macro_exact_power_signs=macro_signs,global_cycles_checked=len(allcycs),compatible_global_cycles=compatible,link_cyclic_orders=orders,opposite_partitions=parts,literal_10_vertex_facets=len(facets),paired_pair_facets=10,actual_link_cycles_verified=rotations,micro_exponent=exp,chart_denominator=10**6,pole_t="1/100"),sort_keys=True))
