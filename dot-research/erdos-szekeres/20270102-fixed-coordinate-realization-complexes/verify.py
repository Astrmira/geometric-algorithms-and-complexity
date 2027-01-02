from pathlib import Path
from itertools import combinations
from fractions import Fraction as F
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
def sign(x):return (x>0)-(x<0)
def table(X):
 A={W:sign(det(*(X[i]for i in W)))for W in combinations(range(len(X)),3)};assert 0 not in A.values();return A
def chi(A,a,b,c):
 W=tuple(sorted((a,b,c)));return A[W]*(-1)**((a>b)+(a>c)+(b>c))
def acyclic(mask,E,m):
 I=[i for i in range(m)if mask>>i&1];U={i:set(b for a,b in E if a==i and mask>>b&1)for i in I};seen={}
 def dfs(i):
  if i in seen:return seen[i]==2
  seen[i]=1
  if not all(dfs(j)for j in U[i]):return False
  seen[i]=2;return True
 return all(dfs(i)for i in I)
def complex_census(m,E):
 K={b for b in range(1<<m)if acyclic(b,E,m)};F0={b for b in K if all((b|1<<i)not in K for i in range(m)if not b>>i&1)};N={b for b in range(1<<m)if b not in K and all((b^1<<i)in K for i in range(m)if b>>i&1)};return K,F0,N
def verify(m):
 z=json.loads((P/f'case{m}.json').read_text());C=[tuple(p)for p in z['centers']];E=[tuple(e)for e in z['edges']];l=len(E);n=8*m+l;assert z['m']==m and len({frozenset(e)for e in E})==l and all(a!=b for a,b in E)
 Q=[[F(t)for t in r]for r in z['parameters']];D=z['scale'];d=F(z['delta']);eta=F(z['eta']);U=z['U'];assert D>0 and eta==d*d/100 and U==3**(m+1)
 P0,P1,H=z['old0'],z['old1'],z['full_new'];assert len(P0)==len(P1)==n and len(H)==m and all(type(a)==int for p in P0+P1+H for a in p)
 A=table(P0);assert A==table(P1);T=table(P1+H);count=2*comb(n,3)+comb(n+m,3)
 def pos(i,s,t):return add(mul(C[i],s),mul(per(C[i]),t))
 def sc(p):
  q=[F(v)*D for v in p];assert all(v.denominator==1 for v in q);return [int(v)for v in q]
 ds=[]
 for e,(i,j)in enumerate(E):
  a=sub(mul(C[i],2),C[j]);v=sub(C[j],C[i]);b=cross(C[i],C[j]);k=z['anchor_shift'][e];assert b and k*dot(v,v)>4*abs(b);ds.append(abs(b));assert P0[e]==sc(a)and P1[e]==sc(add(a,mul(per(v),sign(b)*k*d)));assert chi(T,e,n+i,n+j)==sign(b)
 lo,hi=F(1,1+U*d),F(1,1+d)
 for i,q in enumerate(Q):
  assert 1<q[0]<q[1]<q[2]<q[3]and 1<q[4]<q[5]<q[6]<q[7]
  B=[pos(i,s,eta)for s in q[:2]]+[pos(i,s,-eta)for s in q[2:4]]+[pos(i,lo,t)for t in q[4:6]]+[pos(i,hi,t)for t in q[6:]];L=l+8*i
  assert P0[L:L+8]==P1[L:L+8]==[sc(p)for p in B];assert H[i]==sc(pos(i,F(1,1+2*d),0))
  for j in (0,2,4,6):assert sign(det(P0[L+j],P0[L+j+1],H[i]))==chi(T,L+j,L+j+1,n+i)
 K,F0,N0=complex_census(m,E);assert {r['mask']for r in z['facets']}==F0 and len(z['facets'])==len(F0)
 for r in z['facets']:
  b=r['mask'];L=[i for i in range(m)if b>>i&1];assert L==r['labels']and sorted(r['order'])==L;I={i:k for k,i in enumerate(r['order'])};assert all(I[a]<I[b]for a,b in E if a in I and b in I)
  B=table(P0+r['new']);V=list(range(n))+[n+i for i in L];assert all(s==T[tuple(V[i]for i in W)]for W,s in B.items());count+=len(B)
  assert all(r['new'][k]==sc(pos(i,F(1,1+F(3,2)*d*3**I[i]),0))for k,i in enumerate(L))
 M=max(abs(x)for c in C for x in c);err=(16*M*M*eta+2*M*M*eta*eta)*(1+U*d)**2/min(ds);assert err<d
 assert (len(K),len(F0))=={5:(25,5),6:(52,6)}[m]
 print('MATCH graph',m,l,'old',n,'faces',len(K),'facets',len(F0),'minimal-nonface masks',sorted(N0),'strict det checks',count,'normalized error/delta',str(err/d),flush=True);return count
def bundle_control():
 n=5;H=[(0,1),(1,2,3),(0,3,4)];B=[];E=[]
 for e in H:
  L=list(e)
  while len(L)<3:L.append(L[0])
  t=len(B);B.extend(L);E.extend((t+j,t+(j+1)%len(L))for j in range(len(L)))
 for q in range(1<<n):
  M=sum((q>>a&1)<<i for i,a in enumerate(B));assert acyclic(M,E,len(B))==(not any(all(q>>i&1 for i in h)for h in H))
 print('MATCH bundled arbitrary-complex construction control all 32 selections',flush=True)
if __name__=='__main__':c=sum(verify(m)for m in (5,6));bundle_control();print('MATCH complete graph realizability-complex controls',c,'integer strict determinants',flush=True)
