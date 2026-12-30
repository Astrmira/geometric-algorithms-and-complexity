#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import json
def rank(M):
 a=[list(map(F,r))for r in M];n=len(a);m=len(a[0])if n else 0;i=0
 for j in range(m):
  p=next((p for p in range(i,n)if a[p][j]),None)
  if p is None:continue
  a[i],a[p]=a[p],a[i];q=a[i][j]
  a[i]=[z/q for z in a[i]]
  for k in range(i+1,n):
   z=a[k][j]
   if z:a[k]=[x-z*y for x,y in zip(a[k],a[i])]
  i+=1
  if i==n:break
 return i
def det(M):
 a=[list(map(int,r))for r in M];n=len(a);prev=1;sgn=1
 for i in range(n-1):
  j=next((j for j in range(i,n)if a[j][i]),None)
  if j is None:return 0
  if j!=i:a[i],a[j]=a[j],a[i];sgn=-sgn
  p=a[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    v=a[j][k]*p-a[j][i]*a[i][k];assert v%prev==0
    a[j][k]=v//prev
   a[j][i]=0
  prev=p
 return sgn*a[-1][-1]
def check(S,U):
 n=len(S);P=[[1,s,s*s,u,s*u]for s,u in zip(S,U)]
 assert len(set(S))==n and rank(P)==5
 facets=set();c=0
 for I in combinations(range(n),4):
  if rank([P[i]for i in I])<4:continue
  v=[det([P[i]for i in I]+[p])for p in P];c+=len(v)
  if max(v)<0 or min(v)>0:raise AssertionError("selected zeros")
  if min(v)>=0 or max(v)<=0:
   Z=frozenset(i for i,a in enumerate(v)if a==0)
   assert rank([P[i]for i in Z])==4
   facets.add(Z)
 FS=list(facets);faces=set()
 for A,B in combinations(FS,2):
  C=A&B
  if len(C)>=3 and rank([P[i]for i in C])==3:faces.add(C)
 edges=[]
 for i,j in combinations(range(n),2):
  common=[C for C in FS if i in C and j in C]
  if common and frozenset.intersection(*common)==frozenset((i,j)):edges.append((i,j))
 triangles=[C for C in faces if len(C)==3];polys=[C for C in faces if len(C)>=4]
 for C in polys:
  i,j=sorted(C)[:2]
  X=frozenset(k for k in range(n)if (U[k]-U[i])*(S[j]-S[i])==(U[j]-U[i])*(S[k]-S[i]))
  assert C==X
 for i,j in edges:
  a=sum(i in C and j in C for C in triangles)
  b=sum(i in C and j in C for C in polys)
  assert a>=2 and b<=1 and a+b>=3
 assert 3*len(triangles)>=2*len(edges)>=4*n
 # Count vertex4-polytope edges of each enumerated 2-face.
 for C in faces:assert sum(i in C and j in C for i,j in edges)==len(C)
 # Enumerate the planar face candidates independently, using line membership.
 lines=set()
 for i,j in combinations(range(n),2):
  C=frozenset(k for k in range(n)if (U[k]-U[i])*(S[j]-S[i])==(U[j]-U[i])*(S[k]-S[i]))
  if len(C)>=4:lines.add(C)
 kval=set();prefix=Counter();suffix=Counter()
 assert S==sorted(S)
 for C in lines:
  i,j=sorted(C)[:2];b=F(U[j]-U[i],S[j]-S[i]);a=U[i]-b*S[i]
  outs=[(k,1 if U[k]>a+b*S[k] else -1)for k in range(n)if k not in C]
  signs=[sg for k,sg in outs]
  assert signs
  ch=[h for h in range(1,len(signs))if signs[h]!=signs[h-1]]
  if len(ch)>1:continue
  kval.add(C)
  cut=outs[ch[0]][0]-1 if ch else n-1
  left=sorted(k for k in C if k<=cut);right=sorted(k for k in C if k>cut)
  for k in left[1:]:
   G=[F(U[k]-U[l],S[k]-S[l])for l in range(k)]
   assert b in (min(G),max(G));prefix[k]+=1
  for k in right[:-1]:
   G=[F(U[l]-U[k],S[l]-S[k])for l in range(k+1,n)]
   assert b in (min(G),max(G));suffix[k]+=1
 assert kval==set(polys)
 assert all(z<=2 for z in prefix.values()) and all(z<=2 for z in suffix.values())
 ch=sum(prefix.values())+sum(suffix.values())
 assert sum(len(C)-2 for C in polys)<=ch<=4*(n-1)
 mass=sum(map(len,polys));assert mass<=8*(n-1) and len(polys)<=2*(n-1)
 assert 3*len(triangles)>=3*len(edges)-mass
 return {"vertices":n,"facets":len(facets),"actual_edges":len(edges),"triangles":len(triangles),"nontriangular_2faces":len(polys),"nontriangular_sizes":dict(Counter(map(len,polys))),"determinant_checks":c,"all_long_planar_lines":len(lines),"qualifying_lines":len(kval),"polygon_incidence_mass":mass,"prefix_charges":sum(prefix.values()),"suffix_charges":sum(suffix.values())}
stocks=[]
for n in [6,7,8,10,12]:
 stocks.append((list(range(n)),[i**3-2*i*i+3*i for i in range(n)]))
for a,b in [(4,2),(4,4),(5,3),(6,4),(7,5)]:
 n=a+b;stocks.append((list(range(n)),[0]*a+[2**i for i in range(b)]))
stocks += [
 (list(range(12)),[0]*4+[2*i+1 for i in range(4,8)]+[-i+3 for i in range(8,12)]),
 (list(range(-5,7)),[3,2,1,0,-1,3,8,13,18,4,2,1]),
 (list(range(10)),[0,1,0,-1,0,2,0,-2,0,3]),
 (list(range(8)),[0,-1,0,-2,0,3,0,4]),
]
# Explicit passing multiplier root at a line-contact label s=4.
S0,U0=stocks[-1]
assert S0[4]==4 and U0[4]==0
assert all((z-4)*u>0 for z,u in zip(S0,U0)if u!=0)
assert all((z-4)*u==0 for z,u in zip(S0,U0)if u==0)
B=[check(S,U)for S,U in stocks]
print(json.dumps({"banks":B,"totals":{k:sum(b[k]for b in B)for k in ["vertices","facets","actual_edges","triangles","nontriangular_2faces","determinant_checks","all_long_planar_lines","qualifying_lines","polygon_incidence_mass","prefix_charges","suffix_charges"]}},indent=2))
