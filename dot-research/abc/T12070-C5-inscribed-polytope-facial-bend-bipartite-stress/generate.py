import itertools as it, functools, json, random
from fractions import Fraction as F
from sympy import Matrix
from sympy.polys.matrices import DomainMatrix
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def d2(a,b):return a[0]*b[1]-a[1]*b[0]
def sg(a):return (a>0)-(a<0)
def det4(P,I):
 a,b,c,d=I
 return dot(cross(sub(P[b],P[a]),sub(P[c],P[a])),sub(P[d],P[a]))
def facets(P):
 fs={}
 for a,b,c in it.combinations(range(len(P)),3):
  n=cross(sub(P[b],P[a]),sub(P[c],P[a]))
  if not any(n):continue
  h=[dot(n,sub(x,P[a])) for x in P]
  if max(h)==0 or min(h)==0:
   if min(h)==max(h):raise AssertionError("flat")
   if min(h)==0:n=tuple(-x for x in n)
   fs[tuple(i for i,x in enumerate(h) if x==0)]=n
 return fs
def faceorder(P,Z,n):
 j=max(range(3),key=lambda j:abs(n[j]));a,b=(j+1)%3,(j+2)%3
 O=[sum(P[i][k] for i in Z)/len(Z) for k in (a,b)]
 def v(i):return P[i][a]-O[0],P[i][b]-O[1]
 def cmp(i,j):
  x,y=v(i),v(j);side=lambda z:int(z[1]<0 or(z[1]==0 and z[0]<0))
  return side(x)-side(y) or -sg(d2(x,y))
 Z=list(sorted(Z,key=functools.cmp_to_key(cmp)))
 if dot(cross(sub(P[Z[1]],P[Z[0]]),sub(P[Z[2]],P[Z[0]])),n)<0:Z.reverse()
 return Z
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def sphere(z):
 q=dot(z,z);return (2*z[0]/(1+q),2*z[1]/(1+q),(q-1)/(1+q))
def house(p,N):
 w=sub(N,(F(0),F(0),F(1)));q=dot(w,w);assert q
 return tuple(x-2*dot(p,w)/q*z for x,z in zip(p,w))
def projection(X):
 for k in range(2,200):
  N=sphere((F(2*k+1,7),F(k*k+2,11)))
  if N in X:continue
  assert all(dot(p,p)==1 for p in X)
  if any(dot(cross(sub(X[j],X[i]),sub(X[l],X[i])),sub(N,X[i]))==0 for i,j,l in it.combinations(range(len(X)),3)):continue
  Y=[house(p,N) for p in X];return N,[(p[0]/(1-p[2]),p[1]/(1-p[2])) for p in Y]
 raise AssertionError("no generic pole")
def unproject(P,N):return [house(sphere(z),N) for z in P]
def rank(A):return DomainMatrix.from_Matrix(Matrix(A)).rank() if A else 0
def circ(P,I):
 a,b,c=I;v=sub(P[b],P[a]);w=sub(P[c],P[a]);r=dot(P[b],P[b])-dot(P[a],P[a]);s=dot(P[c],P[c])-dot(P[a],P[a]);D=d2(v,w)
 B=((r*w[1]-s*v[1])/D,(v[0]*s-w[0]*r)/D)
 return B
def localrows(P,Fs):
 L=[];n=len(P)
 for Z in Fs:
  a,b,c=Z[:3];v=sub(P[b],P[a]);w=sub(P[c],P[a]);D=d2(v,w);B=circ(P,(a,b,c))
  for d in Z[3:]:
   x=sub(P[d],P[a]);s=d2(x,w)/D;t=d2(v,x)/D;r=[F(0)]*(2*n)
   for i,l in [(a,-(1-s-t)),(b,-s),(c,-t),(d,F(1))]:
    for j in (0,1):r[2*i+j]=l*(2*P[i][j]-B[j])
   L.append(r)
 return L
def cm(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def cj(a):return(a[0],-a[1])
def edgeorient(T):
 W={}
 for a,b,c in T:
  for i,j,k in [(a,b,c),(b,c,a),(c,a,b)]:assert(i,j) not in W;W[(i,j)]=k
 assert all((j,i) in W for i,j in W)
 return W
def ratio_num(P,i,j,k,l):
 # crossratio argument numerator; denominators norm² positive.
 a,b,c,d=sub(P[l],P[i]),sub(P[k],P[j]),sub(P[l],P[j]),sub(P[k],P[i])
 z=cm(cm(a,b),cj(cm(c,d)))
 return tuple(-v for v in z)
def theta_row(P,i,j,k,l):
 r=[F(0)]*(2*len(P))
 for a,b,s in [(l,i,1),(k,j,1),(l,j,-1),(k,i,-1)]:
  x=sub(P[a],P[b]);v=(-x[1]*s/dot(x,x),x[0]*s/dot(x,x))
  for w in range(2):r[2*a+w]+=v[w];r[2*b+w]-=v[w]
 return r
def triang(Fs,colors,mode):
 T=[]
 for z,Z in enumerate(Fs):
  n=len(Z)
  if mode in ("one","both"):
   goal=1 if mode=="one" or z>0 else -1
   A=[i for i in Z if colors[i]==goal]
   for i,v in enumerate(Z):
    if colors[v]!=goal:T.append((Z[i-1],v,Z[(i+1)%n]))
   if len(A)>2:T.extend((A[0],A[i],A[i+1]) for i in range(1,len(A)-1))
  else:T.extend((Z[0],Z[i],Z[i+1]) for i in range(1,n-1))
 return T
def bipart(n,G):
 col={0:1};q=[0]
 for v in q:
  for e in G:
   if v not in e:continue
   w=next(i for i in e if i!=v)
   if w not in col:col[w]=-col[v];q.append(w)
   elif col[w]==col[v]:return None
 assert len(col)==n;return [col[i] for i in range(n)]
def analyze(X):
 n=len(X);Fdict=facets(X);Fs=[faceorder(X,list(Z),N) for Z,N in sorted(Fdict.items())]
 G=set(tuple(sorted((Z[i],Z[(i+1)%len(Z)]))) for Z in Fs for i in range(len(Z)))
 colors=bipart(n,G);N,P=projection(X);assert unproject(P,N)==X
 L=localrows(P,Fs);q=len(L);assert rank(L)==q-int(colors is not None)
 out=[]
 for mode in (("one","both") if colors else ("fan",)):
  T=triang(Fs,colors,mode);W=edgeorient(T);E={tuple(sorted(e)) for e in W}
  assert len(E)==3*n-6;J=E-G;assert len(J)==q
  signs={sg(ratio_num(P,i,j,W[i,j],W[j,i])[1]) for i,j in G}
  assert len(signs)==1 and 0 not in signs
  if signs=={-1}:T=[(a,c,b) for a,b,c in T];W=edgeorient(T)
  assert all(ratio_num(P,i,j,W[i,j],W[j,i])[1]>0 for i,j in G)
  assert all(ratio_num(P,i,j,W[i,j],W[j,i])[1]==0 and ratio_num(P,i,j,W[i,j],W[j,i])[0]>0 for i,j in J)
  A={e:theta_row(P,*e,W[e],W[e[::-1]]) for e in E}
  assert all(sum(A[e][k] for e in E if i in e)==0 for i in range(n) for k in range(2*n))
  assert rank(list(A.values()))==2*n-6
  JJ=sorted(J);AJ=[A[e] for e in JJ];assert rank(AJ)==q-int(colors is not None)
  b=[1]*q
  if colors:
   coeff=[colors[i]+colors[j] for i,j in JJ]
   assert all(sum(c*row[k] for c,row in zip(coeff,AJ))==0 for k in range(2*n))
   nump=coeff.count(2);numm=coeff.count(-2)
   if mode=="one":
    assert nump and numm==0
    out.append({"mode":mode,"triangles":T,"same_plus":nump,"same_minus":numm,"rank":rank(AJ),"full_rank":2*n-6});continue
   assert nump and numm
   b=[numm if x==2 else nump if x==-2 else 1 for x in coeff]
  v,par=Matrix(AJ).gauss_jordan_solve(Matrix(b));v=v.subs({p:0 for p in par})
  U=[(F(v[2*i]),F(v[2*i+1])) for i in range(n)]
  assert all(sum(row[2*i+a]*U[i][a] for i in range(n) for a in range(2))==bb for row,bb in zip(AJ,b))
  t=F(1,2);target={tuple(sorted(x)) for x in T}
  for step in range(500):
   P1=[tuple(p[a]+t*u[a] for a in range(2)) for p,u in zip(P,U)]
   X1=unproject(P1,N)
   if set(facets(X1))==target:break
   t/=2
  else:raise AssertionError("no physical refinement")
  out.append({"mode":mode,"triangles":T,"b":b,"U":[list(map(str,u)) for u in U],"t":str(t),"X1":[list(map(str,x)) for x in X1],"rank":rank(AJ),"full_rank":2*n-6,"same_plus":nump if colors else None,"same_minus":numm if colors else None,"halves":step})
 return {"X":[list(map(str,x)) for x in X],"N":list(map(str,N)),"P":[list(map(str,p)) for p in P],"faces":Fs,"colors":colors,"quotient":q,"residual_rank":rank(L),"cases":out}
def stock(k):
 if k==0:return [tuple(map(F,(a*F(2,3),b*F(2,3),c*F(1,3)))) for a,b,c in it.product((-1,1),repeat=3)]
 if k==1:return [(F(1),F(0),F(0)),(F(0),F(1),F(0)),(F(-1),F(0),F(0)),(F(0),F(-1),F(0)),(F(0),F(0),F(1))]
 m={2:3,3:5,4:6}[k]
 t=[F(-2),F(-1),F(0),F(1),F(2),F(5)]
 return [(a*F(4,5),b*F(4,5),s*F(3,5)) for s in (-1,1) for a,b in map(circle,t[:m])]
if __name__=="__main__":
 import sys
 print(json.dumps(analyze(stock(int(sys.argv[1]))),sort_keys=True,separators=(",",":")))
