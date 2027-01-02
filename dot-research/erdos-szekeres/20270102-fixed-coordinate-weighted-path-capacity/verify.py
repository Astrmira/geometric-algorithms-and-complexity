from pathlib import Path
from fractions import Fraction as F
from itertools import combinations,permutations
from math import comb
import json
P=Path(__file__).resolve().parent
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def mul(a,k):return tuple(x*k for x in a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def per(a):return (-a[1],a[0])
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sg(x):return (x>0)-(x<0)
def table(X):
 A={W:sg(det(*(X[i]for i in W)))for W in combinations(range(len(X)),3)};assert 0 not in A.values();return A
def chi(A,a,b,c):
 W=tuple(sorted((a,b,c)));return A[W]*(-1)**((a>b)+(a>c)+(b>c))
def check(name):
 z=json.loads((P/f'{name}.json').read_text());assert z['name']==name;m=z['m'];C=[tuple(c)for c in z['centers']];E=set(map(tuple,z['edges']));edges=list(map(tuple,z['edges']));e=len(E);n=e+8*m;U=F(z['U']);d=F(z['delta']);eta=F(z['eta']);D=z['scale'];P0,P1,H=z['old0'],z['old1'],z['full_new'];assert len(P0)==len(P1)==n and len(H)==m==5 and e==5
 A=table(P0);assert A==table(P1);T=table(P1+H);checks=2*comb(n,3)+comb(n+m,3)
 def pos(i,s,t):return add(mul(C[i],s),mul(per(C[i]),t))
 def sc(p):
  v=[F(a)*D for a in p];assert all(q.denominator==1 for q in v);return [int(q)for q in v]
 ds=[]
 for k,(i,j)in enumerate(edges):
  b=cross(C[i],C[j]);v=sub(C[j],C[i]);a=sub(mul(C[i],2),C[j]);K=z['anchor_shift'][k];assert b and K*dot(v,v)>8*abs(b);ds.append(abs(b));assert P0[k]==sc(a)and P1[k]==sc(add(a,mul(per(v),sg(b)*K*d)));assert chi(T,k,n+i,n+j)==sg(b)
 lo,hi=F(1,1+U*d),F(1,1+d)
 for i,q0 in enumerate(z['parameters']):
  q=list(map(F,q0));assert 1<q[0]<q[1]<q[2]<q[3]and 1<q[4]<q[5]<q[6]<q[7]
  B=[pos(i,s,eta)for s in q[:2]]+[pos(i,s,-eta)for s in q[2:4]]+[pos(i,lo,t)for t in q[4:6]]+[pos(i,hi,t)for t in q[6:]];L=e+8*i;assert P0[L:L+8]==P1[L:L+8]==[sc(p)for p in B]
  w=(1+U)/2;assert 1<w<U and H[i]==sc(pos(i,F(1,1+w*d),0))
  for j in (0,2,4,6):assert sg(det(P0[L+j],P0[L+j+1],H[i]))==chi(T,L+j,L+j+1,n+i)
 # Independent exhaustive small directed-path oracle, with no longest-path DP.
 K=set()
 for mask in range(1<<m):
  I=[i for i in range(m)if mask>>i&1];bad=False
  for k in range(2,len(I)+1):
   for W in permutations(I,k):
    if all((W[j],W[j+1])in E for j in range(k-1)):
     if (W[-1],W[0])in E or 2**(k-1)>=U:bad=True;break
   if bad:break
  if not bad:K.add(mask)
 F0={b for b in K if all((b|1<<i)not in K for i in range(m)if not b>>i&1)};N={b for b in range(1<<m)if b not in K and all((b^1<<i)in K for i in range(m)if b>>i&1)}
 assert {r['mask']for r in z['facets']}==F0
 for r in z['facets']:
  I=[i for i in range(m)if r['mask']>>i&1];assert I==r['labels'];v=dict(zip(I,map(F,r['u_factors'])));assert all(1<a<U for a in v.values())and all(v[j]>2*v[i]for i,j in E if i in v and j in v)
  assert r['new']==[sc(pos(i,F(1,1+v[i]*d),0))for i in I];B=table(P0+r['new']);J=list(range(n))+[n+i for i in I];assert all(s==T[tuple(J[i]for i in W)]for W,s in B.items());checks+=len(B)
 M=max(abs(a)for c in C for a in c);err=(16*M*M*eta+2*M*M*eta*eta)*(1+U*d)**2/min(ds);gap=min(abs(2**k-U)for k in range(1,m));assert gap>0 and err*(2**m-1)<d*min(F(1),gap)
 assert (len(K),len(F0))=={'flag':(12,3),'path2':(23,7)}[name]
 print('MATCH',name,'faces',len(K),'facets',len(F0),'minimal nonfaces',sorted(N),'strict determinant checks',checks,flush=True)
 return checks
if __name__=='__main__':print('MATCH total',sum(check(x)for x in('flag','path2')),'integer determinant checks',flush=True)
