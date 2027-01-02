from pathlib import Path
from itertools import combinations
from math import comb
from fractions import Fraction as F
import json
P=Path(__file__).resolve().parent
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(a,k):return tuple(k*x for x in a)
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def per(a):return (-a[1],a[0])
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def det(a,b,c):return cross(sub(b,a),sub(c,a))
def sign(x):return (x>0)-(x<0)
def table(X):
 A={W:sign(det(*(X[i]for i in W)))for W in combinations(range(len(X)),3)};assert 0 not in A.values();return A
def chi(A,a,b,c):
 W=tuple(sorted((a,b,c)));return A[W]*(-1)**((a>b)+(a>c)+(b>c))
def verify(m):
 z=json.loads((P/f'case{m}.json').read_text());assert z['m']==m;C=[tuple(c)for c in z['centers']];V=[per(c)for c in C];D=z['scale'];d=F(z['delta']);eta=F(z['eta']);U=z['U'];M=max(abs(v)for c in C for v in c);assert D>0 and U==3**m and eta==d*d/100
 n=9*m;X=z['old0'];Y=z['old1'];H=z['full_new'];assert len(X)==len(Y)==n and len(H)==m and all(type(v)==int for p in X+Y+H for v in p)
 old=table(X);assert old==table(Y);A=table(Y+H);E=[cross(C[i],C[(i+1)%m])for i in range(m)];assert min(E)>0
 # Exact coordinate template and guard lines, with rational ordinary coordinates recovered by common positive scale.
 lo=F(1,1+U*d);hi=F(1,1+d);Q=[[F(a)for a in q]for q in z['parameters']]
 def pos(i,s,t):return add(mul(C[i],s),mul(V[i],t))
 def sc(a):return [int(v*D)for v in a]if all((v*D).denominator==1 for v in map(F,a))else (_ for _ in()).throw(AssertionError('noninteger scale'))
 anchors=[sub(mul(C[i],2),C[(i+1)%m])for i in range(m)];assert X[:m]==[sc(p)for p in anchors]
 for i,k in enumerate(z['anchor_shift']):
  w=sub(C[(i+1)%m],C[i]);assert k>0 and k*dot(w,w)>4*E[i];assert Y[i]==sc(add(anchors[i],mul(per(w),k*d)))
  assert chi(A,i,n+i,n+(i+1)%m)==1
  p=Q[i];assert 1<p[0]<p[1]<p[2]<p[3]and 1<p[4]<p[5]<p[6]<p[7]
  G=[pos(i,s,eta)for s in p[:2]]+[pos(i,s,-eta)for s in p[2:4]]+[pos(i,lo,t)for t in p[4:6]]+[pos(i,hi,t)for t in p[6:]]
  l=m+8*i;assert X[l:l+8]==Y[l:l+8]==[sc(p)for p in G];assert H[i]==sc(pos(i,F(1,1+2*d),0));assert lo<F(1,1+2*d)<hi
  # Four old pair signs force strict rectangular bounds for any new point matching target row.
  # Every target point already lies strictly on each interior side: guard endpoints fixed under P0,P1.
  for j in (0,2,4,6):assert sign(det(X[l+j],X[l+j+1],H[i]))==chi(A,l+j,l+j+1,n+i)
 # All proper maximal new-label restrictions simultaneously physically realize the same target table with old0 fixed.
 I=set();checks=2*comb(n,3)+comb(n+m,3)
 for r in z['proper_witnesses']:
  j=r['deleted'];assert j not in I;I.add(j);L=[i for i in range(m)if i!=j];assert L==r['labels'];B=table(X+r['new']);W=list(range(n))+[n+i for i in L]
  assert all(s==A[tuple(W[i]for i in T)]for T,s in B.items());checks+=len(B)
  U0={i:F(3,2)*d*3**k for k,i in enumerate((j+a+1)%m for a in range(m-1))}
  assert all(r['new'][k]==sc(pos(i,F(1,1+U0[i]),0))for k,i in enumerate(L))
 assert I==set(range(m))
 # Analytical cycle contradiction: determinant error bound after transverse displacements.
 err=(16*M*M*eta+2*M*M*eta*eta)*(1+U*d)**2/min(E);assert err<d
 # Normalized margin bound: every desired positive edge forces u_next - 2u_i > -err;
 # summing gives -sum u_i > -m err, contrary to u_i>d.
 print('MATCH',m,'cycle, old',n,'all strict determinant checks',checks,'delta',d,'error/delta',str(err/d),'proper simultaneous witness count',m,flush=True)
 return checks
if __name__=='__main__':
 c=sum(verify(m)for m in(3,4,5));print('MATCH all arbitrary-arity construction controls',c,'exact determinants',flush=True)
