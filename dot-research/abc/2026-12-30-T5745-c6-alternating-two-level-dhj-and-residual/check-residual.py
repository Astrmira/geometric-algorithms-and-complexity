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
def pattern_gen(s,u,I):
 P=[point(s[i],u[i],r) for i,r in I];R=[[1,p[0],p[1]] for p in P]
 lam=[(-1)**j*det([r for k,r in enumerate(R) if k!=j]) for j in range(4)]
 assert any(lam)
 V=tuple(sum(l*p[j] for l,p in zip(lam,P)) for j in range(5))
 assert V[:2]==(0,0)
 return primitive(V)
def reduced(s,u):
 G=set();n=len(s)
 for inds in itertools.combinations([(i,r) for i in range(n) for r in (0,1)],4):
  I=set(i for i,r in inds)
  if len(I)==4:
   A=[[r for i,r in inds if u[i]==U] for U in sorted(set(u))]
   if not all(len(z)==2 and z[0]==z[1] for z in A):continue
  elif len(I)==3:
   rep=next(i for i in I if sum(j==i for j,r in inds)==2)
   other=[(i,r) for i,r in inds if i!=rep]
   if not (u[other[0][0]]==u[other[1][0]]!=u[rep] and other[0][1]==other[1][1]):continue
  else:continue
  w=pattern_gen(s,u,inds)
  if w:G.add(w)
 return G
def run(s):
 n=len(s);D=Q(1,1000000);u=[(i%2)*D for i in range(n)];M=9;t0=2
 # Low pair at right, high pair at left.
 la,lb=n-4,n-2;ha,hb=1,3
 SL=s[la]+s[lb];SH=s[ha]+s[hb];kap=D/(SL-SH)
 assert kap>0 and (1-D)/(2*kap)>s[-1]-s[0]+1
 w=pattern_gen(s,u,[(i,0) for i in (la,lb,ha,hb)])
 assert w[2] and w[3] and w[4]==0 and -Q(w[3],w[2])==kap
 # Certify genuine same-row tetrahedral facet in the 4D row.
 c=s[ha];d=s[hb];rowA1=-kap*(c+d)-D;rowA0=kap*c*d
 rowD0=(kap*s[la]*s[lb]-rowA0)
 # low level u=0 => A0 and A1 must fit low roots; use low data then D0 to fit high.
 rowA1=-kap*SL;rowA0=kap*s[la]*s[lb]
 rowD0=(kap*s[ha]*s[hb]-rowA0)/D
 RV=[kap*x*x+rowA1*x+rowA0+(rowD0+x)*v for x,v in zip(s,u)]
 assert all(v==0 if i in (la,lb,ha,hb) else v>0 for i,v in enumerate(RV))
 G4=reduced(s,u);assert w in G4
 beta=-D/(1-D);b=beta-1;A0=F(beta,0)
 assert A0==F(beta,D) and -2*D<beta<0
 q0=(Q(0),b-2*t0,Q(0),Q(0),Q(1));h0=A0+t0*t0-b*t0
 cidx,didx=ha,hb;lidx=0
 targets=[(cidx,t0),(didx,t0),(lidx,t0+1)]
 T=[point(s[i],u[i],t) for i,t in targets]
 as1,at1,h1=solve([[p[0],p[1],1] for p in T],[-kap*p[2]-p[3] for p in T])
 q1=(as1,at1,kap,Q(1),Q(0))
 assert all(dot(q0,p)+h0==dot(q1,p)+h1==0 for p in T)
 assert dot(q0,w)==dot(q1,w)==0
 A=[point(x,y,t) for x,y in zip(s,u) for t in range(1,M+1)]
 flags=[(i,t) in targets for i in range(n) for t in range(1,M+1)]
 V0=[dot(q0,p)+h0 for p in A];V1=[dot(q1,p)+h1 for p in A]
 assert all(v>=0 for v in V0)
 assert all(flag or v0>0 or v1>0 for flag,v0,v1 in zip(flags,V0,V1))
 endpoints=[point(x,y,t) for x,y in zip(s,u) for t in (0,M+1)]
 E=[(dot(q0,p)+h0,dot(q1,p)+h1) for p in endpoints]
 assert len(set(E))==len(E) and min(x for x,y in E)>0
 pars=[];used=set(E);pairs=list(itertools.combinations(range(n),2))
 for j,(i,k) in enumerate(pairs):
  e=s[k]-s[i]
  for h in range(1000):
   lam=Q(1,2)+Q(h,10000);x=s[i]+lam*e
   P=(x,0,x*x,0,0);v=(dot(q0,P)+h0,dot(q1,P)+h1)
   if v not in used:used.add(v);break
  else:raise AssertionError
  C=Q(1)+Q(j,100);K=v[0]/(e*e*(1+Q(j,len(pairs))))
  pars.append((x,e,C,K))
 K0=4*(M+2)**2
 Pmax=max(K0*(1+4*C)/(2*e) for x,e,C,K in pars)
 Rmax=s[-1]-s[0];dmin=min(s[i+1]-s[i] for i in range(n-1))
 delta=min(Q(1,10**9*(M+2)**2*(Rmax+1)**2),D*dmin/(100*Pmax*Rmax),1/(100*Pmax))
 assert delta*Pmax<Q(1,2) and 2*Pmax*delta*Rmax/dmin<D/10
 while True:
  centers=list(endpoints)
  for x,e,C,K in pars:
   centers.extend([(x,Q(0),x*x,0,0),(x,0,x*x+C*e*e,K*e*e/delta,0),(x,0,x*x+C*e*e,-K*e*e/delta,0)])
  U=[(dot(q0,p)+h0,dot(q1,p)+h1) for p in centers]
  assert all(a>0 for a,b in U)
  roots=sorted((-a/b,i) for i,(a,b) in enumerate(U) if b<0)
  aC,k=roots[0]
  if roots[1][0]>aC and len(set(U))==len(U) and all(flag or v0+aC*v1>0 for flag,v0,v1 in zip(flags,V0,V1)):break
  delta/=2;assert delta>Q(1,2**150)
 G=set(G4)
 for a,b in itertools.combinations(centers,2):
  p=primitive(sub(a,b))
  if p:G.add(p)
 for i in range(5):G.add(tuple(int(i==j) for j in range(5)))
 G=sorted(G);V=[(dot(q0,g),dot(q1,g)) for g in G]
 assert [g for g,(a,b) in zip(G,V) if not a and not b]==[w]
 lower=max([Q(0)]+[-a/b for a,b in V if b and 0<-a/b<aC])
 left=(aC+max(lower,aC/2))/2
 while any(i!=k and a+left*b<=U[k][0]+left*U[k][1] for i,(a,b) in enumerate(U)):left=(left+aC)/2
 mid=(left+aC)/2
 sig=[(1 if a+b*mid>0 else -1) if a or b else 0 for a,b in V]
 S0=sum(z*a for z,(a,b) in zip(sig,V));S1=sum(z*b for z,(a,b) in zip(sig,V))
 tau=min(Q(1,10**70),(U[k][0]+U[k][1]*left)/(2*(S0+S1*left)))
 for t in range(1,M+1):
  ql=(0,-2*t,0,0,1);hl=t*t
  Cmin=min(dot(ql,p)+hl for p in centers);Zmax=sum(abs(dot(ql,g)) for g in G)
  assert Cmin>0 and Zmax>0;tau=min(tau,Cmin/(2*Zmax))
 z=-(U[k][0]-tau*S0)/(U[k][1]-tau*S1);assert left<z<aC
 q=add(q0,scale(q1,z));h=h0+z*h1
 H=[dot(q,p)+h for p in A]
 assert all(a==0 if f else a>0 for a,f in zip(H,flags))
 cv=[dot(q,p)+h for p in centers];gv=[dot(q,g) for g in G]
 assert cv[k]==min(cv) and cv.count(cv[k])==1
 assert [g for g,x in zip(G,gv) if not x]==[w]
 assert cv[k]-tau*sum(abs(x) for x in gv)==0
 ZP=tuple(sum(-z*g[j] for z,g in zip(sig,G)) for j in range(5))
 auxends=[add(centers[k],scale(add(ZP,scale(w,z)),tau)) for z in (-1,1)]
 assert all(dot(q,p)+h==0 for p in auxends)
 R=[(1,)+p for p in T+auxends]
 assert any(det([r[:j]+r[j+1:] for r in R]) for j in range(6))
 desig=0
 for t in range(1,M+1):
  qt=(0,-2*t,0,0,1);hl=t*t
  assert all(dot(qt,p)+hl==0 if j%M==t-1 else dot(qt,p)+hl>0 for j,p in enumerate(A))
  assert min(dot(qt,p)+hl for p in centers)-tau*sum(abs(dot(qt,g)) for g in G)>0
  Z=[(1,)+A[i*M+t-1] for i in range(n)]
  assert any(det([r[:j]+r[j+1:] for r in [Z[i] for i in [0,2,4,1,3]]]) for j in range(6))
  desig+=len(A)+len(centers)+len(G)
 print(json.dumps(dict(labels=n,s=[str(x) for x in s],level_gap=str(D),kappa=str(kap),same_row_tetra_labels=[la,lb,ha,hb],
   mixed_originals=targets,reduced_original_generators=len(G4),auxiliary_centers=len(centers),total_generators=len(G),
   a=str(z),delta=str(delta),tau=str(tau),actual_simplex_vertices=5,original_score_checks=len(A),
   auxiliary_score_checks=len(G)+len(centers),designated_score_checks=desig),sort_keys=True),flush=True)
run([Q(i) for i in range(12)])
run([Q(i*i+i) for i in range(14)])
