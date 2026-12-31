# Exact independent-set polynomials of every triangulation of an ordered polygon.
from pathlib import Path
import json,math
D=Path(__file__).resolve().parent
def mul(a,b,shift=0):
 return tuple(sum(a[j]*b[k+shift-j]for j in range(max(0,k+shift-5),min(5,k+shift)+1))for k in range(6))
def combine(L,R):
 a=mul(L[0],R[0]);b=mul(L[2],R[1],1)
 return (tuple(x+y for x,y in zip(a,b)),mul(L[1],R[0]),mul(L[0],R[2]))
Z=(1,0,0,0,0,0);X=(0,1,0,0,0,0);S={2:{(Z,X,X)}};W={2:{(Z,X,X):(0,None,None)}};out=[]
for n in range(3,16):
 C=set();w={};count=0;prod=0
 for a in range(2,n):
  b=n+1-a
  for u in S[a]:
   for v in S[b]:
    p=combine(u,v);prod+=1
    if p not in C:C.add(p);w[p]=(a,u,v)
 assert C;S[n]=C;W[n]=w
 m=min(sum(p[i][5]for i in range(3))for p in C)
 q=min(p for p in C if sum(p[i][5]for i in range(3))==m)
 def edges(n,p,start):
  if n==2:return [(start,start+1)]
  a,u,v=W[n][p];return edges(a,u,start)+edges(n+1-a,v,start+a-1)+[(start,start+n-1)]
 E=sorted(set(edges(n,q,0)));assert len(E)==2*n-3
 # Independent brute force count of minimizing actual triangulation.
 import itertools
 I=[s for s in itertools.combinations(range(n),5)if not any(a in s and b in s for a,b in E)] if n>=5 else []
 assert len(I)==m
 out.append(dict(n=n,catalan=math.comb(2*(n-2),n-2)//(n-1),signatures=len(C),products=prod,min_independent_five=m,attaining_edges=E,attaining_boundary_polynomials=q))
 print(n,len(C),prod,m,flush=True)
(D/'dp-result.json').write_text(json.dumps(out,indent=2)+'\n')
