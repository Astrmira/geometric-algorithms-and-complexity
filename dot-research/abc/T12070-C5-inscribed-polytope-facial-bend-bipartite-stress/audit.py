import itertools as it,json,sys
from fractions import Fraction as F
def det(M):
 n=len(M);v=F(0)
 for p in it.permutations(range(n)):
  z=F(1)
  for i,j in enumerate(p):z*=M[i][j]
  v+=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))*z
 return v
def d4(X,I):return det([[1,*X[i]] for i in I])
def sg(x):return (x>0)-(x<0)
def sub(a,b):return [x-y for x,y in zip(a,b)]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def cross2(a,b):return a[0]*b[1]-a[1]*b[0]
def rank(rows):
 A=[list(map(F,r)) for r in rows];r=0
 for c in range(len(A[0])):
  j=next((j for j in range(r,len(A)) if A[j][c]),None)
  if j is None:continue
  A[r],A[j]=A[j],A[r];v=A[r][c];A[r]=[x/v for x in A[r]]
  for i in range(r+1,len(A)):
   if A[i][c]:
    k=A[i][c];A[i]=[x-k*y for x,y in zip(A[i],A[r])]
  r+=1
  if r==len(A):break
 return r
def modrank(rows,p=1000000007):
 A=[[int(x.numerator)%p*pow(int(x.denominator),-1,p)%p for x in row] for row in rows];r=0
 for c in range(len(A[0])):
  j=next((j for j in range(r,len(A)) if A[j][c]),None)
  if j is None:continue
  A[r],A[j]=A[j],A[r];v=pow(A[r][c],-1,p);A[r]=[x*v%p for x in A[r]]
  for i in range(r+1,len(A)):
   if A[i][c]:
    k=A[i][c];A[i]=[(x-k*y)%p for x,y in zip(A[i],A[r])]
  r+=1
  if r==len(A):break
 return r
def faces(X):
 R=set();n=len(X)
 for I in it.combinations(range(n),3):
  h=[0 if j in I else d4(X,(*I,j)) for j in range(n)]
  if any(h) and (max(h)==0 or min(h)==0):R.add(tuple(j for j,v in enumerate(h) if v==0))
 return R
def tangent(p):
 R=[cross(p,tuple(int(i==j) for i in range(3))) for j in range(3)]
 return next((a,b) for a,b in it.combinations(R,2) if any(cross(a,b)))
def residual(X,Fs):
 B=[tangent(p) for p in X];R=[]
 for Z in Fs:
  for j in Z[3:]:
   I=(*Z[:3],j);M=[[1,*X[i]] for i in I];row=[F(0)]*(2*len(X))
   for k,i in enumerate(I):
    for a,u in enumerate(B[i]):
     Q=[v[:] for v in M];Q[k]=[0,*u];row[2*i+a]=det(Q)
   R.append(row)
 return R
def stereog(P,N):
 w=sub(N,(0,0,1));Y=[[x-2*dot(p,w)/dot(w,w)*z for x,z in zip(p,w)] for p in P]
 return [[x/(1-p[2]) for x in p[:2]] for p in Y]
def universe(P,i,j,k,l,velocity=None):
 # Direct differentiated inversion at endpoint i. Return turn and linear row.
 def w(z):r=sub(P[z],P[i]);q=dot(r,r);return [r[0]/q,-r[1]/q]
 W={z:w(z) for z in (j,k,l)}
 a=sub(W[j],W[l]);b=sub(W[k],W[j])
 R=[F(0)]*(2*len(P))
 for m in (i,j,k,l):
  for s in range(2):
   def dw(z):
    r=sub(P[z],P[i]);q=dot(r,r);d=[0,0];d[s]=int(m==z)-int(m==i)
    return [d[0]/q-r[0]*2*dot(r,d)/(q*q),-d[1]/q+r[1]*2*dot(r,d)/(q*q)]
   da=sub(dw(j),dw(l));db=sub(dw(k),dw(j))
   R[2*m+s]=cross2(b,db)/dot(b,b)-cross2(a,da)/dot(a,a)
 return cross2(a,b),dot(a,b),R
def audit(R):
 X=[list(map(F,x)) for x in R["X"]];n=len(X);N=list(map(F,R["N"]));P=[list(map(F,p)) for p in R["P"]];Fs=R["faces"];C=R["colors"]
 assert all(dot(x,x)==1 for x in X) and dot(N,N)==1 and stereog(X,N)==P
 assert all(det([[1,*P[i]] for i in I]) for I in it.combinations(range(n),3))
 assert faces(X)=={tuple(sorted(Z)) for Z in Fs}
 G={tuple(sorted((Z[i],Z[(i+1)%len(Z)]))) for Z in Fs for i in range(len(Z))}
 if C:
  assert sum(C)==0 and all(C[i]!=C[j] for i,j in G)
 else:
  colors={0:1};q=[0];odd=False
  for v in q:
   for i,j in G:
    if v not in (i,j):continue
    w=j if i==v else i
    if w in colors:odd|=colors[w]==colors[v]
    else:colors[w]=-colors[v];q.append(w)
  assert odd
 L=residual(X,Fs);r=rank(L);assert r==R["residual_rank"]==R["quotient"]-int(C is not None)
 cases=[]
 for B in R["cases"]:
  T=B["triangles"];D={}
  for a,b,c in T:
   for i,j,k in [(a,b,c),(b,c,a),(c,a,b)]:assert (i,j) not in D;D[(i,j)]=k
  assert all((j,i) in D for i,j in D)
  E={tuple(sorted(e)) for e in D};J=sorted(E-G)
  assert len(E)==3*n-6 and len(J)==R["quotient"]
  A={}
  for i,j in E:
   x,y,a=universe(P,i,j,D[i,j],D[j,i])
   assert (x>0) if (i,j) in G else (x==0 and y>0)
   A[i,j]=a
  assert all(sum(x[k] for e,x in A.items() if v in e)==0 for k in range(2*n) for v in range(n))
  assert modrank(list(A.values()))==B["full_rank"]==2*n-6
  assert modrank([A[e] for e in J])==B["rank"]==r
  if C:
   coeff=[C[i]+C[j] for i,j in J];assert coeff.count(2)==B["same_plus"] and coeff.count(-2)==B["same_minus"]
   assert all(sum(c*A[e][k] for c,e in zip(coeff,J))==0 for k in range(2*n))
  if B["mode"]=="one":
   assert C and B["same_plus"]>0 and B["same_minus"]==0
   cases.append({"mode":"one","same_plus":B["same_plus"],"same_minus":0});continue
  U=[list(map(F,u)) for u in B["U"]];t=F(B["t"]);assert t>0
  assert all(sum(x[2*i+a]*U[i][a] for i in range(n) for a in range(2))==b>0 for x,b in zip([A[e] for e in J],B["b"]))
  X1=[list(map(F,x)) for x in B["X1"]];assert all(dot(x,x)==1 for x in X1)
  P1=stereog(X1,N);assert P1==[[x+t*y for x,y in zip(p,u)] for p,u in zip(P,U)]
  target={tuple(sorted(z)) for z in T}
  assert target==faces(X1)
  # Actual complete strict supporting-triangle sign check.
  signs=0
  for I in target:
   h=[d4(X1,(*I,j)) for j in range(n) if j not in I];assert min(h)>0 or max(h)<0;signs+=len(h)
  cases.append({"mode":B["mode"],"triangles":len(target),"strict_support_signs":signs,"positive_bends":len(J)})
 return {"n":n,"faces":len(Fs),"residual_rank":r,"quotient":R["quotient"],"cases":cases}
if __name__=="__main__":print(json.dumps(audit(json.loads(sys.stdin.read())),sort_keys=True))
