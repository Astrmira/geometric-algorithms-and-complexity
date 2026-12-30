import json,itertools,math,os
from fractions import Fraction as Q
from ballutil import det,dot,solve,mul,sgn,sqsign,poles,H
assert __debug__
D=os.path.dirname(os.path.abspath(__file__))
def mask(J):return sum(1<<i for i in J)
def matmul(A,B):return [mul(v,B)for v in A]
def scale(t,v):return [t*x for x in v]
def plus(a,b):return [x+y for x,y in zip(a,b)]
def minus(a,b):return [x-y for x,y in zip(a,b)]
def Pmat(A):
 G=[[dot(x,y)for y in A]for x in A];n=len(A)
 P=[]
 for j in range(4):
  c=solve(G,[x[j]for x in A])
  P.append([sum(c[k]*A[k][i]for k in range(n))for i in range(4)])
 assert all(dot(P[i],P[j])==P[i][j]for i in range(4)for j in range(4))
 return P
def make_h(i,W):
 w=W[i];q=dot(w,w);assert q>0
 for k in range(300):
  D=2**k;v=Q(D*D,q);t=Q(math.isqrt(v.numerator//v.denominator)+1,D)
  if t*t*q>=4:continue
  h=scale(t,w)
  if dot(h,w)>0 and dot(h,w)**2>q and all(dot(h,x)<=0 or dot(h,x)**2<dot(x,x)for j,x in enumerate(W)if any(x)and j!=i):
   return h,k
 raise ValueError('no separating term')
def star(z,a,b):
 V=[[Q(x)for x in v]for v in z['U']];G=[mask(K)for K in z['blocks']if len(K)<5]
 allowed=[i for i in range(16)if i not in (a,b) and not any(mask((a,b,i))&g==g for g in G)]
 if not allowed:return None
 u,v=V[a],V[b];P=Pmat([u,v]);I=[[Q(i==j)-P[i][j]for j in range(4)]for i in range(4)]
 W=[mul(x,I)for x in V];Y=[mul(x,P)for x in V]
 assert all(dot(w,y)==0 and plus(w,y)==x for x,w,y in zip(V,W,Y))
 assert not any(W[a])and not any(W[b])
 assert all(bool(any(W[i]))==(i in allowed)for i in range(16)if i not in (a,b))
 B=[[dot(x,y)for y in (u,v)]for x in (u,v)]
 cc=solve(B,[dot(u,u)+1,dot(v,v)+1]);g0=plus(scale(cc[0],u),scale(cc[1],v))
 assert dot(g0,u)>0 and dot(g0,u)**2>dot(u,u) and dot(g0,v)>0 and dot(g0,v)**2>dot(v,v)
 assert all(dot(g0,x)<0 for i,x in enumerate(V)if i not in (a,b)and not any(W[i]))
 NH=[make_h(i,W)for i in allowed]
 for k in range(300):
  e=Q(1,2**k);M=[[I[i][j]+e*P[i][j]for j in range(4)]for i in range(4)]
  R=[mul(x,M)for x in V];q=[dot(x,x)for x in R];assert all(x>0 for x in q)
  ok=True
  for i,(h,_) in zip(allowed,NH):
   N=plus(scale(e,g0),h)
   for j,x in enumerate(V):
    s=sqsign(dot(N,x),-1,q[j])
    if s!=(1 if j in (a,b,i)else -1):ok=False;break
   if not ok:break
  if ok:break
 else:raise ValueError('no anisotropy')
 normal=[plus(g0,h)for h,_ in NH]
 # Independent pole on unit sphere outside the entire star.
 p=None
 for x in poles():
  if any(dot(n,x)>=1 for n in normal):continue
  if any(dot(r,x)>0 and dot(r,x)**2==s for r,s in zip(R,q)):continue
  p=x;break
 assert p is not None and dot(p,p)==1
 J=H(p);assert mul(p,J)==[0,0,0,1]
 r=[mul(x,J)for x in R]
 assert all(dot(x,x)==s and not(x[3]>0 and x[3]**2==s)for x,s in zip(r,q))
 count=0
 for i,n in zip(allowed,normal):
  g=mul(n,J);assert g[3]==dot(n,p)<1
  C=[x/(1-g[3])for x in g[:3]];r2=(dot(g,g)-1)/(1-g[3])**2;assert r2>0
  for j,(x,s) in enumerate(zip(r,q)):
   Z=[x[h]+C[h]*x[3]for h in range(3)]
   f=dot(Z,Z)+dot(C,C)*s-r2*(s+x[3]**2)
   g0r=-2*dot(Z,C)+2*r2*x[3]
   sign=sqsign(f,g0r,s)
   assert sign==(-1 if j in (a,b,i)else 1)
   assert sqsign(dot(n,R[j]),-1,s)==-sign
   count+=1
 return dict(pair=[a,b],allowed=len(allowed),epsilonExponent=k,maxHPrecision=max(v for _,v in NH),pole=list(map(str,p)),powers=count,zeroOthers=sum(not any(W[i])for i in range(16)if i not in (a,b)))
if __name__=='__main__':
 Z=json.load(open(os.path.join(D,'input.json')));res=[]
 for z in Z:
  V=z['U'];B=z['blocks'];assert sorted(i for K in B for i in K)==list(range(16))
  for K in B:assert all(sum(V[i][j]for i in K)==0 for j in range(4))
  G=[mask(K)for K in B if len(K)<5]
  for J in itertools.combinations(range(16),4):assert bool(det([V[i]for i in J]))==(not any(mask(J)&g==g for g in G))
  A=[]
  for a,b in itertools.combinations(range(16),2):
   o=star(z,a,b)
   if o is not None:A.append(o)
  q=dict(profile=list(map(len,B)),stars=len(A),strictTripleRequests=sum(o['allowed']for o in A),ordinaryPowerChecks=sum(o['powers']for o in A),maximumEpsilonExponent=max(o['epsilonExponent']for o in A),maximumHPrecision=max(o['maxHPrecision']for o in A),zeroThirdControls=sum(o['zeroOthers']for o in A))
  res.append(q);print(json.dumps(q),flush=True)
 print(json.dumps(dict(MATCH=True,stocks=len(res),stars=sum(q['stars']for q in res),trueOrdinaryPowerChecks=sum(q['ordinaryPowerChecks']for q in res),trueTripleRequests=sum(q['strictTripleRequests']for q in res),rank4Checks=4*math.comb(16,4))),flush=True)
