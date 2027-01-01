import sys,json,itertools as it
from fractions import Fraction as F
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def evalq(p,q):return q[0]*dot(p,p)+dot(q[1:-1],p)+q[-1]
def rref(A):
 A=[list(map(F,r)) for r in A];r=0;piv=[]
 for j in range(len(A[0])):
  k=next((k for k in range(r,len(A)) if A[k][j]),None)
  if k is None:continue
  A[r],A[k]=A[k],A[r];v=A[r][j];A[r]=[x/v for x in A[r]]
  for i in range(len(A)):
   if i!=r and A[i][j]:
    v=A[i][j];A[i]=[x-v*y for x,y in zip(A[i],A[r])]
  piv.append(j);r+=1
  if r==len(A):break
 return A,piv
def gauge_null(P,Z):
 d=len(P[0]);A=[[F(1) for i in Z]]+[[P[i][j] for i in Z] for j in range(d)]+[[dot(P[i],P[i]) for i in Z]]
 R,piv=rref(A)
 return [tuple(F(int(j==k)) if j not in piv else -R[piv.index(j)][k] for j in range(len(Z))) for k in range(len(Z)) if k not in piv]
def row(P,q,Z,l):
 d=len(P[0]);v=[F(0)]*(d*len(P))
 for i,t in zip(Z,l):
  for j in range(d):v[i*d+j]=t*(q[j+1]+2*q[0]*P[i][j])
 return v
def audit(r):
 P=[tuple(map(F,p)) for p in r["P"]];a=tuple(map(F,r["a"]));d=len(a);n=len(P)
 S=[];w=[]
 for p in P:
  delta=[x-y for x,y in zip(p,a)];w.append(1/dot(delta,delta));S.append(tuple(x+w[-1]*y for x,y in zip(a,delta)))
 M=[];N=[];np=ns=0;cov=0
 for B in r["incidences"]:
  q=tuple(map(F,B["q"]));Z=B["Z"]
  assert [i for i,p in enumerate(P) if evalq(p,q)==0]==Z
  D=gauge_null(P,Z)
  # Get transformed generalized equation independently by matching its evaluations on
  # universal polynomial basis points around inversion center, not using coefficient expansion.
  # q^T(a)=σ, q^T(a±e_j)=q(a±e_j), the squared inversion multiplier on those unit points is1.
  zero=q[0];vs=[evalq(tuple(a[k]+int(k==j) for k in range(d)),q) for j in range(d)]
  us=[evalq(tuple(a[k]-int(k==j) for k in range(d)),q) for j in range(d)]
  A=(vs[0]+us[0])/2-zero;mid=[(v-u)/2 for v,u in zip(vs,us)]
  assert all((v+u)/2-zero==A for v,u in zip(vs,us))
  qt=(A,*[v-2*A*x for v,x in zip(mid,a)],zero-dot(mid,a)+A*dot(a,a))
  assert all(evalq(s,qt)==wi*evalq(p,q) for p,s,wi in zip(P,S,w))
  ns+=q[0]!=0 and qt[0]==0;np+=q[0]==0 and qt[0]!=0
  DD=gauge_null(S,Z);assert len(DD)==len(D)
  M.extend(row(P,q,Z,l) for l in D);N.extend(row(S,qt,Z,l) for l in DD)
  # Projective dual gauge transforms with w inverse; use Householder reflection identity.
  for l in D:
   l1=[v/w[i] for i,v in zip(Z,l)]
   assert sum(l1)==0 and all(sum(v*S[i][j] for i,v in zip(Z,l1))==0 for j in range(d)) and sum(v*dot(S[i],S[i]) for i,v in zip(Z,l1))==0
   for i in Z:
    delta=[x-y for x,y in zip(P[i],a)];g=[2*qt[0]*S[i][k]+qt[k+1] for k in range(d)]
    reflected=[v-2*dot(delta,g)*w[i]*u for v,u in zip(g,delta)]
    assert reflected==[q[j+1]+2*q[0]*P[i][j] for j in range(d)]
    cov+=d
 rk=len(rref(M)[1]);rk2=len(rref(N)[1]);assert rk==rk2==r["counts"]["rank"] and len(M)==len(N)==r["counts"]["quotient"]
 assert ns==r["counts"]["sphere_to_plane"] and np==r["counts"]["plane_to_sphere"]
 return {"d":d,"n":n,"incidences":len(r["incidences"]),"rank":rk,"stress":len(M)-rk,"covariance":cov,"sphere_to_plane":ns,"plane_to_sphere":np}
if __name__=="__main__":print(json.dumps(audit(json.loads(sys.stdin.read())),sort_keys=True))
