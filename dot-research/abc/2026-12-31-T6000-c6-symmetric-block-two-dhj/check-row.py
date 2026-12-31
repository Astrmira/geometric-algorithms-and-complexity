from fractions import Fraction as Q
import itertools,math,json
def det(A):
 A=[list(r) for r in A];n=len(A);sgn=1;prev=1
 for k in range(n-1):
  r=next((r for r in range(k,n) if A[r][k]),None)
  if r is None:return 0
  if r!=k:A[k],A[r]=A[r],A[k];sgn=-sgn
  p=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):A[i][j]=(p*A[i][j]-A[i][k]*A[k][j])//prev
   A[i][k]=0
  prev=p
 return sgn*A[-1][-1]
def row(P):
 R=(Q(1),)+tuple(map(Q,P));D=math.lcm(*(a.denominator for a in R))
 return tuple(int(D*a) for a in R)
def point(s,u,t):return (s,t+u,s*s,s*(t+u),t*t+2*t*u)
def dot(p,q):return sum(a*b for a,b in zip(p,q))
def canonical(c):
 g=math.gcd(*c);c=[a//g for a in c]
 return tuple(c if next(a for a in c if a)>0 else [-a for a in c])
def F(U,beta):return abs(U+beta/2)-beta*U-beta/2
def check(s,u,M):
 k=len(s);assert k>=4 and k%2==0
 levels=set(u);assert len(levels)==2
 lo,hi=sorted(levels);gap=hi-lo
 ll=[i for i,q in enumerate(u) if q==lo];hh=[i for i,q in enumerate(u) if q==hi]
 gs=[abs(s[i]+s[j]-s[l]-s[m]) for i,j in itertools.combinations(ll,2) for l,m in itertools.combinations(hh,2)]
 sgap=min((v for v in gs if v>0),default=1)
 assert all(len([i for i in range(k) if u[i]==x]) in (2,6) for x in levels)
 K=4*(M+2)**2
 # physical d=(0,1) and pair e=(s_j-s_i,0), n=(0,s_j-s_i), C=1.
 Pmax=max(Q(5*K,2*abs(s[j]-s[i])) for i,j in itertools.combinations(range(k),2))
 # a scaled slope is bounded by 2*Pmax*delta / min pair distance, across whole line.
 L=max(s)-min(s);dmin=min(s[j]-s[i] for i,j in itertools.combinations(range(k),2))
 delta=Q(1,10**15*(M+2)**2*(L+1)**4)
 assert Pmax*delta<Q(1,2)
 omega=2*Pmax*delta*L/dmin
 assert omega < gap/10
 assert Q(3,2)*omega*(1+3*(Q(L,dmin))**2)<gap/8
 assert Q(3,2)*omega*(1+Q(8*L,sgap))<gap/4
 A=[point(x,u[i],t) for i,x in enumerate(s) for t in range(1,M+1)]
 centers=[point(x,u[i],t) for i,x in enumerate(s) for t in (0,M+1)]
 for i,j in itertools.combinations(range(k),2):
  e=s[j]-s[i];x=Q(s[i]+s[j],2)
  centers.extend([(x,0,x*x,0,0),(x,0,x*x+e*e,e*e/delta,0),(x,0,x*x+e*e,-e*e/delta,0)])
 X=[row(p) for p in A];G=list(dict.fromkeys(row(p) for p in centers))
 checks=0
 for t in range(1,M+1):
  c=(t*t,0,-2*t,0,0,1)
  Z=[]
  for j,p in enumerate(X):
   v=dot(c,p);assert v==0 if j%M==t-1 else v>0
   if v==0:Z.append(p)
  assert all(dot(c,p)>0 for p in G)
  if k>=12:
   R=[Z[i] for i in ll[:3]+hh[:2]]
   assert any(det([r[:j]+r[j+1:] for r in R]) for j in range(6))
  checks+=len(X)+len(G)
 seen=set();cands=indep=rawsup=sup=exact5=threshold=th_checks=0;supports={}
 for t in range(1,M+1):
  P=[i*M+t-1 for i in range(k)]
  if t<M:P += [i*M+t for i in range(k)]
  for I in itertools.combinations(P,5):
   if min(j%M+1 for j in I)!=t:continue
   cands+=1;R=[X[i] for i in I]
   c=[(-1)**j*det([r[:j]+r[j+1:] for r in R]) for j in range(6)]
   if not any(c):continue
   indep+=1;c=canonical(c)
   if c in seen:continue
   seen.add(c);V=[dot(c,p) for p in X]
   if min(V)<0<max(V):continue
   if min(V)<0:c=tuple(-v for v in c);V=[-v for v in V]
   assert min(V)==0
   rawsup+=1
   if any(dot(c,p)<0 for p in G):continue
   sup+=1
   Z=[(j//M,j%M+1) for j,v in enumerate(V) if v==0]
   assert len(Z)>=6,(s,u,c,Z)
   supports[len(Z)]=supports.get(len(Z),0)+1
   if c[5]==0:
    assert any(all((i,t1) in Z for t1 in range(1,M+1)) for i,t in Z);continue
   assert c[5]>0
   tt=min(t for i,t in Z);assert max(t for i,t in Z)<=tt+1
   if len(set(t for i,t in Z))==1:continue
   # normalized recentered score A(s)+v^2+(a*s+b)*v.
   a=Q(c[4],c[5]);b=Q(c[2],c[5])+2*tt
   beta=[1+b+a*x for x in s]
   U=[v for v in levels if min(beta)+2*v<=0<=max(beta)+2*v]
   assert len(U)<=1
   if U:
    threshold+=1;low=U[0];high=next(x for x in levels if x!=low)
    assert max(F(low,z) for z in beta)<min(F(high,z) for z in beta);th_checks+=k
    lowct=len(set(i for i,t in Z if u[i]==low));highct=len(set(i for i,t in Z if u[i]==high))
    assert lowct<=2
    if a!=0 and len(Z)>=5 and highct<6:
     assert False, (a,c,Z)
    if a==0 and lowct==2:
     assert highct!=1
 print(json.dumps(dict(labels=k,suffixes=M,originals=len(X),aux_centers=len(G),delta=str(delta),
  designated_exact_support_checks=checks,adjacent_candidate_tuples=cands,independent_candidates=indep,
  raw_support_normals=rawsup,augmented_support_normals=sup,exact_five_original_supports=exact5,
  threshold_supports=threshold,threshold_gap_checks=th_checks,original_contact_histogram=supports),sort_keys=True),flush=True)
check([0,1,2,3,5,6,9,10,12,13,14,15],[Q(-1,8) if j//2%2==j%2 else Q(1,8) for j in range(12)],6)
# A second nonuniform letter bank; smaller slope bound uses its actual spread.
check([0,2,5,7],[Q(-1,11),Q(1,9),Q(1,9),Q(-1,11)],6)
check([0,2,7,9],[Q(-1,11),Q(1,9)]*2,6)

# Actual contiguous counterexample: it survives physical pair guards, despite
# all unequal low/high pair sums. Both low macros occur twice at the constant threshold.
s=list(range(12));u=[Q(-1,8)]*6+[Q(1,8)]*6;M=6;delta=Q(1,10**15*(M+2)**2*13**4)
A=[point(x,u[i],t) for i,x in enumerate(s) for t in range(1,M+1)]
centers=[point(x,u[i],t) for i,x in enumerate(s) for t in (0,M+1)]
for i,j in itertools.combinations(range(len(s)),2):
 e=s[j]-s[i];x=Q(s[i]+s[j],2)
 centers.extend([(x,0,x*x,0,0),(x,0,x*x+e*e,e*e/delta,0),(x,0,x*x+e*e,-e*e/delta,0)])
X=[row(p) for p in A];G=list(dict.fromkeys(row(p) for p in centers));c=(265,-1,-440,1,0,160)
zero=[i for i,p in enumerate(X) if dot(c,p)==0];assert [(i//M,i%M+1) for i in zero]==[(0,1),(0,2),(1,1),(1,2),(6,1)]
assert all(dot(c,p)>=0 for p in X) and all(dot(c,p)>0 for p in G)
R=[X[i] for i in zero];assert any(det([v[:j]+v[j+1:] for v in R]) for j in range(6))
print(json.dumps(dict(contiguous_counterexample=True,normal=c,contact_labels=[(i//M,i%M+1) for i in zero],originals=len(X),centers=len(G),rank5=True),sort_keys=True),flush=True)
