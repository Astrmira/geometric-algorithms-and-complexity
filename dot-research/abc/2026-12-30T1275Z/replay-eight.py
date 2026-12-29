from fractions import Fraction as F
from math import lcm
from itertools import combinations,product
from collections import Counter
import json
C=Counter()
b=4;r=4;K=8*r;m=b*K;N=2*m;K0=F(73,25)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def introw(P):
 d=lcm(*(z.denominator for z in P));return [int(z*d) for z in P]
def det(M):
 M=[r[:] for r in M];n=len(M);prev=1;sgn=1
 for k in range(n-1):
  p=next((i for i in range(k,n) if M[i][k]),None)
  if p is None:return 0
  if p!=k:M[p],M[k]=M[k],M[p];sgn=-sgn
  d=M[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    a=M[i][j]*d-M[i][k]*M[k][j];assert a%prev==0;M[i][j]=a//prev
   M[i][k]=0
  prev=d
 return sgn*M[-1][-1]
def norm(M):
 return [(-1)**j*det([r[:j]+r[j+1:] for r in M]) for j in range(len(M[0]))]
def support(S,H):
 A=norm([H[i] for i in S])
 if not any(A):return None
 vals=[dot(A,H[i]) for i in range(len(H))]
 if min(vals)<0 and max(vals)>0:return None
 if max(vals)>0:A=[-x for x in A];vals=[-x for x in vals]
 if sum(v==0 for v in vals)!=4:return None
 assert all(vals[i]==0 for i in S)
 return A
def ci(i):return (1,0,-1,2,-2,1,0,-1)[i%8]
def bi(i):return (F(-1,2),F(0),F(5,12),F(-3,14),F(-3,14),F(5,12),F(0),F(-1,2))[i%8]
def macro(eps):
 U=[];V=[]
 for q in range(b):
  for i in range(K):
   z=eps*F(i,2);c=(1-z*z)/(1+z*z);s=2*z/(1+z*z)
   for j in range(q):c,s=-s,c
   c2=c*c-s*s;s2=2*c*s
   u=(F(3,5)*c,F(3,5)*s,F(4,5)*c2,F(4,5)*s2)
   d=(-F(3,5)*s,F(3,5)*c,-F(8,5)*s2,F(8,5)*c2)
   dd=(-F(3,5)*c,-F(3,5)*s,-F(16,5)*c2,-F(16,5)*s2)
   w2=tuple(x+K0*y for x,y in zip(dd,u))
   ddd=(F(3,5)*s,-F(3,5)*c,F(32,5)*s2,-F(32,5)*c2)
   v=tuple(x+eps**2*bi(i)*z-eps**3*ci(i)/(6*K0)*y for x,y,z in zip(d,w2,ddd))
   assert dot(u,u)==1 and dot(u,v)==0
   U.append(u);V.append(v)
 assert len(set(U))==m and all(sum(p[j] for p in U)==0 for j in range(4))
 return U,V
local=[]
for q in range(b):
 for i in range(K-1):
  for j in range(i+2,K-1):
   f=(i,i+1,j,j+1)
   signs=[]
   for a in f:
    prod=1
    for z in f:
     if z!=a:prod*=a-z
    value=prod+bi(a)*6*(4*a-sum(f))+ci(a)
    # Some unused local facets could have zero limit; only far-descents and the three gadget clauses are required.
    signs.append(None if not value else int(value<0))
   if j-i>=9:assert signs==[1,0,1,0]
   if j-i>=9 or (i//8==(j+1)//8):
    assert all(s is not None for s in signs)
    local.append((tuple(q*K+i for i in f),tuple(signs)))
    C['local_integer_Pprime_signs']+=4
pairs=[(i,j) for i,j in combinations(range(m),2) if i//K!=j//K or j-i>=8]
for i,j in pairs:
 if i//K!=j//K:continue
 d=j-i
 for k in range(K):
  z=k-i%K
  if z in (0,d):continue
  a=(12*d*(bi(i%K)-bi(j%K))-(ci(i%K)+ci(j%K)))/(d*d+6*(bi(i%K)+bi(j%K)))
  bb=(6*bi(i%K)*(a-2*d)+ci(i%K))/d
  P=z*(z-d)*(z*(z-d)+a*z+bb)
  assert P>0
  C['exact_limiting_Hermite_gaps']+=1
def oldtest(eps):
 U,V=macro(eps);H=[introw((F(1),)+u) for u in U];T=[introw(v) for v in V];assert det(H[:5])!=0
 for f,sig in local:
  A=support(f,H)
  if A is None or any((dot(A[1:],T[i])>0)!=bool(s) or dot(A[1:],T[i])==0 for i,s in zip(f,sig)):return None
 # Exact supports with prescribed tangent orthogonality for every required pair.
 for i,j in pairs:
  a,b=H[i],H[j]
  d=[a[k]*b[0]-b[k]*a[0] for k in range(1,5)]
  A=norm([d,T[i],T[j]])
  if not any(A):return None
  h=dot(A,a[1:])
  if h<0:A=[-x for x in A];h=-h
  if not h:return None
  assert dot(A,b[1:])*a[0]==h*b[0]
  if any(dot(A,g[1:])*a[0]>=h*g[0] for k,g in enumerate(H) if k not in (i,j)):return None
 return U,V
eps=F(1,2**12)
for trial in range(12):
 rr=oldtest(eps)
 if rr is not None:break
 eps/=16
else:raise AssertionError('macro sign/support')
U,V=rr
C['macro_epsilon_retries']=trial;C['verified_local_old_facets']=len(local);C['verified_old_tangent_pair_supports']=len(pairs)
print('macro verified',eps,len(local),len(pairs),flush=True)
Fspec=[tuple(2*i+s for i,s in zip(f,sig)) for f,sig in local]+[(2*i,2*i+1,2*j,2*j+1) for i,j in pairs]
assert len(Fspec)==len(set(Fspec))
def split(u,v,e):
 w=tuple(e*a for a in v);q=dot(w,w);assert dot(u,w)==0
 return [tuple(((1-q)*a+2*s*b)/(1+q) for a,b in zip(u,w)) for s in (-1,1)]
eta=eps**10
for trial in range(8):
 P=[p for u,v in zip(U,V) for p in split(u,v,eta)]
 assert len(set(P))==N and all(dot(p,p)==1 for p in P)
 H=[introw((F(1),)+p) for p in P]
 ok=True
 for f in Fspec:
  if support(f,H) is None:ok=False;break
 if ok:break
 eta/=2**16
else:raise AssertionError('actual strict specified facets')
C['split_eta_retries']=trial
C['strict_actual_local_lifts']=len(local)
C['strict_actual_cross_block_2plus2']=sum(i//K!=j//K for i,j in pairs)
C['strict_actual_sameblock_distance8_2plus2']=sum(i//K==j//K for i,j in pairs)
C['strict_actual_total_facets']=len(Fspec)
C['literal_actual_support_comparisons']=len(Fspec)*N
# Exact gadget table and every one of the 6561 occupancy assignments.
gadget=[(i,i+1,j,j+1) for i in range(7) for j in range(i+2,7)]
sigG=[]
for f in gadget:
 z=[]
 for i in f:
  P=1
  for j in f:
   if i!=j:P*=i-j
  val=P+bi(i)*6*(4*i-sum(f))+ci(i)
  assert val
  z.append(int(val<0))
 sigG.append(tuple(z))
assert [''.join(map(str,sig)) for sig in sigG]==['0000','0011','0010','0000','0011','1111','1110','1100','1111','1010','1000','1011','0000','0011','1111']
mx=0
for bits in product((-1,0,1),repeat=8):
 C['eight_group_assignment_controls']+=1
 if any(a==1 and b==0 for a,b in zip(bits,bits[1:])):continue
 if any(tuple(bits[i] for i in f)==sig for f,sig in zip(gadget,sigG)):continue
 C['eight_group_surviving_words']+=1
 mx=max(mx,sum(x!=-1 for x in bits))
assert mx==6 and C['eight_group_surviving_words']==2210
C['eight_group_maximum_occupied']=mx
for a,d in combinations(range(r),2):
 if d-a<2:continue
 for i in range(8*a,8*a+7):
  for j in range(8*d,8*d+7):
   assert j-i>=9
   C['far_descent_pair_controls']+=1
C['alpha_upper']=m-2*b*(r-2)+8
C['macro_count']=m;C['refined_count']=N
assert C['alpha_upper']<N/2
print(json.dumps({'stats':C,'epsilon':[eps.numerator,eps.denominator],'eta':[eta.numerator,eta.denominator]},separators=(',',':')),flush=True)
