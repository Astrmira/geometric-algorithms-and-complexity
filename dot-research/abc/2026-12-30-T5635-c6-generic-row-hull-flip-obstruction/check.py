import itertools,math,json,random
from fractions import Fraction as Q
def add(p,q):return tuple(x+y for x,y in zip(p,q))
def sub(p,q):return tuple(x-y for x,y in zip(p,q))
def scale(p,s):return tuple(s*x for x in p)
def dot(p,q):return sum(x*y for x,y in zip(p,q))
def F(beta,u):return abs(u+beta/2)-beta*u-beta/2
def solve(A,B):
 M=[list(map(Q,r))+[Q(b)] for r,b in zip(A,B)];n=len(M)
 for j in range(n):
  k=next(k for k in range(j,n) if M[k][j]);M[j],M[k]=M[k],M[j]
  v=M[j][j];M[j]=[x/v for x in M[j]]
  for k in range(n):
   if k!=j and M[k][j]:
    v=M[k][j];M[k]=[a-v*b for a,b in zip(M[k],M[j])]
 return tuple(r[-1] for r in M)
def det(A):
 A=[list(map(Q,r)) for r in A];n=len(A);v=Q(1)
 for j in range(n):
  k=next((k for k in range(j,n) if A[k][j]),None)
  if k is None:return Q(0)
  if k!=j:A[k],A[j]=A[j],A[k];v=-v
  p=A[j][j];v*=p
  for k in range(j+1,n):
   if A[k][j]:
    z=A[k][j]/p
    for l in range(j+1,n):A[k][l]-=z*A[j][l]
 return v
def primitive(v):
 d=math.lcm(*(Q(x).denominator for x in v));v=[int(d*x) for x in v];g=math.gcd(*v)
 if not g:return None
 v=[x//g for x in v]
 if next(x for x in v if x)<0:v=[-x for x in v]
 return tuple(v)
def point(s,u,t):return (s,t+u,s*s,s*(t+u),t*t+2*t*u)
def hull_flips(s,u):
 cuts=sorted(-2*x for x in u);n=len(s);ans=[]
 for lo,hi in zip(cuts,cuts[1:]):
  bmid=(lo+hi)/2;sign=[1 if x+bmid/2>0 else -1 for x in u]
  f0=[a*x for a,x in zip(sign,u)]
  f1=[-x+Q(a-1,2) for a,x in zip(sign,u)]
  for I in itertools.combinations(range(n),3):
   i,j,k=I
   def delta(v):return (s[j]-s[i])*(v[k]-v[i])-(s[k]-s[i])*(v[j]-v[i])
   a=delta(f0);b=delta(f1)
   if not b:continue
   beta=-a/b
   if not lo<beta<hi:continue
   v=[F(beta,x) for x in u]
   sl=(v[j]-v[i])/(s[j]-s[i]);ic=v[i]-sl*s[i]
   margins=[ic+sl*x-y for x,y in zip(s,v)]
   if min(margins)<0 or tuple(i for i,x in enumerate(margins) if x==0)!=I:continue
   r=[0 if beta+2*u[i]>0 else 1 for i in I]
   assert set(r)=={0,1} and sl!=0
   ans.append((beta,I,r,ic,sl))
 return ans
def gens4(s,u):
 P=[point(s[i],u[i],r) for i in range(len(s)) for r in (0,1)]
 G=set()
 for I in itertools.combinations(range(len(P)),4):
  R=[[1,P[i][0],P[i][1]] for i in I]
  lam=[(-1)**j*det([r for k,r in enumerate(R) if k!=j]) for j in range(4)]
  assert any(lam)
  w=tuple(sum(l*P[i][j] for l,i in zip(lam,I)) for j in range(5))
  assert w[:2]==(0,0)
  W=primitive(w)
  if W:G.add(W)
 return G
def run(s,u):
 n=len(s);flips=hull_flips(s,u)
 assert flips
 G4=gens4(s,u)
 # Choose any nonpure-axis same-row direction from the first available tuple.
 w=None
 for I in itertools.combinations(range(n),4):
  P=[point(s[i],u[i],0) for i in I];R=[[1,p[0],p[1]] for p in P]
  l=[(-1)**j*det([r for k,r in enumerate(R) if k!=j]) for j in range(4)]
  W=primitive(tuple(sum(a*p[j] for a,p in zip(l,P)) for j in range(5)))
  if W and W[2] and W[3]:
   w=W;break
 assert w and w in G4 and w[4]==0
 for beta,I,rv,ic,sl in flips:
  t0=2;b=beta-1
  h0=ic+t0*t0-b*t0;q0=(sl,b-2*t0,Q(0),Q(0),Q(1))
  targets=[(i,t0+r) for i,r in zip(I,rv)]
  T=[point(s[i],u[i],t) for i,t in targets]
  a2=-Q(w[3],w[2])
  a_s,a_t,h1=solve([[p[0],p[1],1] for p in T],[-a2*p[2]-p[3] for p in T])
  q1=(a_s,a_t,a2,Q(1),Q(0))
  assert all(dot(q0,p)+h0==dot(q1,p)+h1==0 for p in T)
  assert dot(q0,w)==dot(q1,w)==0
  M=9
  while min(dot(q0,point(x,y,M+1))+h0 for x,y in zip(s,u))<=max(dot(q0,point(x,y,0))+h0 for x,y in zip(s,u)):M+=1
  ends=[point(x,y,t) for x,y in zip(s,u) for t in (0,M+1)]
  E=[dot(q0,p)+h0 for p in ends]
  if len(set(E))!=len(E):continue
  if min(E)<=0:raise AssertionError
  break
 else:raise AssertionError("endpoint genericity")
 A=[point(x,y,t) for x,y in zip(s,u) for t in range(1,M+1)]
 flags=[(i,t) in targets for i in range(n) for t in range(1,M+1)]
 assert all((dot(q0,p)+h0==0) if flag else (dot(q0,p)+h0>0) for p,flag in zip(A,flags))
 pars=[];used=set(E)
 pairs=list(itertools.combinations(range(n),2))
 for j,(i,k) in enumerate(pairs):
  e=s[k]-s[i]
  for h in range(1000):
   lam=Q(1,2)+Q(h,10000);x=s[i]+lam*e
   v=dot(q0,(x,0,x*x,0,0))+h0
   if v not in used:used.add(v);break
  else:raise AssertionError
  assert v>0
  C=Q(1)+Q(j,10)
  K=v/(e*e*(1+Q(j,len(pairs))))
  pars.append((x,e,C,K))
 delta=Q(1,2**18)
 while True:
  centers=list(ends)
  for x,e,C,K in pars:
   centers.extend([(x,Q(0),x*x,0,0),(x,0,x*x+C*e*e,K*e*e/delta,0),(x,0,x*x+C*e*e,-K*e*e/delta,0)])
  U=[(dot(q0,p)+h0,dot(q1,p)+h1) for p in centers]
  assert all(a>0 for a,b in U)
  roots=sorted((-a/b,i) for i,(a,b) in enumerate(U) if b<0)
  aC,k=roots[0]
  if roots[1][0]>aC and all(flag or dot(q0,p)+h0+aC*(dot(q1,p)+h1)>0 for p,flag in zip(A,flags)):
   break
  delta/=2
  assert delta>Q(1,2**100)
 G=set(G4)
 for a,b in itertools.combinations(centers,2):
  p=primitive(sub(a,b))
  if p:G.add(p)
 for i in range(5):G.add(tuple(int(i==j) for j in range(5)))
 G=sorted(G);H=[(dot(q0,g),dot(q1,g)) for g in G]
 assert [g for g,(a,b) in zip(G,H) if a==b==0]==[w]
 # Choose left breakpoint strictly within the unique minimizer interval and polynomial sign cell.
 lower=max([Q(0)]+[-a/b for a,b in H if b and 0<-a/b<aC])
 left=(aC+max(lower,aC/2))/2
 while any(i!=k and a+left*b<=U[k][0]+left*U[k][1] for i,(a,b) in enumerate(U)):
  left=(left+aC)/2
 mid=(left+aC)/2
 sign=[(1 if a+b*mid>0 else -1) if a or b else 0 for a,b in H]
 S0=sum(z*a for z,(a,b) in zip(sign,H));S1=sum(z*b for z,(a,b) in zip(sign,H))
 v=U[k][0]+U[k][1]*left;sr=S0+S1*left
 assert v>0 and sr>0
 tau=min(Q(1,10**30),v/(2*sr))
 for t in range(1,M+1):
  ql=(0,-2*t,0,0,1);hl=t*t
  Cmin=min(dot(ql,p)+hl for p in centers)
  Zmax=sum(abs(dot(ql,g)) for g in G)
  assert Cmin>0 and Zmax>0;tau=min(tau,Cmin/(2*Zmax))
 a=-(U[k][0]-tau*S0)/(U[k][1]-tau*S1)
 assert left<a<aC
 q=add(q0,scale(q1,a));h=h0+a*h1
 original=[dot(q,p)+h for p in A]
 assert all(x==0 if f else x>0 for x,f in zip(original,flags))
 cv=[dot(q,p)+h for p in centers];gv=[dot(q,g) for g in G]
 assert cv[k]==min(cv) and cv.count(cv[k])==1
 assert [g for g,z in zip(G,gv) if not z]==[w]
 assert cv[k]-tau*sum(abs(z) for z in gv)==0
 zp=tuple(sum(-z*g[j] for z,g in zip(sign,G)) for j in range(5))
 ends=[add(centers[k],scale(add(zp,scale(w,sgn)),tau)) for sgn in (-1,1)]
 assert all(dot(q,p)+h==0 for p in ends)
 R=[(Q(1),)+p for p in T+ends]
 assert any(det([r[:j]+r[j+1:] for r in R]) for j in range(6))
 designated=0
 for t in range(1,M+1):
  ql=(0,-2*t,0,0,1);hl=t*t;V=[dot(ql,p)+hl for p in A]
  assert all(v==0 if j%M==t-1 else v>0 for j,v in enumerate(V))
  assert min(dot(ql,p)+hl for p in centers)-tau*sum(abs(dot(ql,g)) for g in G)>0
  Z=[(Q(1),)+A[i*M+t-1] for i in range(n)]
  assert any(det([r[:j]+r[j+1:] for r in Z[:5]]) for j in range(6))
  designated+=len(A)+len(centers)+len(G)
 return dict(macros=n,M=M,s=[str(v) for v in s],u=[str(v) for v in u],
             hull_flips=len(flips),selected_beta=str(beta),contacts=targets,w=list(w),aux_centers=len(centers),
             zonotope_generators=len(G),delta=str(delta),tau=str(tau),actual_a=str(a),
             genuine_simplex_vertices=5,original_exact_signs=len(A),auxiliary_exact_signs=len(G)+len(centers),
             designated_exact_signs=designated)
if __name__=="__main__":
 rng=random.Random(22813)
 for n in (6,6,7,8,9):
  s=sorted(Q(x) for x in rng.sample(range(1,130),n))
  u=[Q(x,1024) for x in rng.sample(range(-200,201),n)]
  def good():
   if any(det([[1,s[i],u[i]] for i in I])==0 for I in itertools.combinations(range(n),3)):return False
   for I in itertools.combinations(range(n),4):
    if det([[1,s[i],s[i]*s[i],u[i]] for i in I])==0:return False
   return True
  while not good():u=[Q(x,1024) for x in rng.sample(range(-200,201),n)]
  z=run(s,u)
  print(json.dumps(z,sort_keys=True),flush=True)
