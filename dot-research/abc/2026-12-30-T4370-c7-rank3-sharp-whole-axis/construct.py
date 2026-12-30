import sympy as s, math, itertools,json
from fractions import Fraction as F
x=s.symbols('x');a=F(1,2);A=[-a,-2*a-1,-a-2,F(-1)];Z=[-a,2*a+1,-a-2,F(1)];H=[a,F(0),a+2,F(0)]
def ev(q,t):return sum(v*t**i for i,v in enumerate(q))
def herm(u,v):
 D=[Z[i]-A[i] for i in range(4)];d=v-u;val=ev(D,v);dv=ev([D[1],2*D[2],3*D[3]],v);L=dv/d**2-2*val/d**3;M=val/d**2-L*v
 return [A[0]+M*u*u,A[1]+L*u*u-2*M*u,A[2]+M-2*L*u,A[3]+L]
def ell(u,v):
 q=herm(u,v);return q[2]-5*q[0]
def root(u,theta):
 l=1+theta-F(1,10);r=1+theta+F(1,10)
 assert ell(u,l)<0<ell(u,r)
 for _ in range(130):
  z=(l+r)/2
  if ell(u,z)>0:r=z
  else:l=z
 return (l+r)/2
def construct(n):
 m=n-2
 for attempt in range(10):
  eta=F(1,1000*m*m*2**attempt);e=eta**4
  uu=[-1+eta*i for i in range(1,m+1)];vv=[root(u,eta*i) for i,u in enumerate(uu,1)];assert all(a<b for a,b in zip(vv,vv[1:]))
  P=[A,Z]
  for u,v in zip(uu,vv):
   q=herm(u,v);q[2]=5*q[0];P.append([z+e*h for z,h in zip(q,H)])
  times=[];want=[]
  # early apex A plus every rim protrusion
  times.append(uu[0]-eta/2);want.append(0)
  for i,u in enumerate(uu):
   times.append(u);want.append(i+2)
   times.append((u+uu[i+1])/2 if i+1<m else u+eta/2);want.append(0)
  # middle rim descending order
  for i in range(m,0,-1):
   times.append(-eta*i/3);want.append(i+1)
  # late apex Z plus every rim protrusion
  times.append(vv[0]-eta/2);want.append(1)
  for i,v in enumerate(vv):
   times.append(v);want.append(i+2)
   times.append((v+vv[i+1])/2 if i+1<m else v+eta/2);want.append(1)
  assert len(times)==5*n-8 and all(l<r for l,r in zip(times,times[1:])) and all(l!=r for l,r in zip(want,want[1:]))
  gap=min(ev(P[i],t)-ev(q,t) for i,t in zip(want,times) for j,q in enumerate(P) if j!=i)
  assert all(q[2]==5*q[0] for q in P)
  if gap>0:return P,times,want,eta,e,gap
  print('failed',n,attempt,str(gap),flush=True)
 raise Exception('no sample')
def word(P):
 Q=[s.Poly(sum(s.Rational(c)*x**k for k,c in enumerate(q)),x,domain=s.QQ) for q in P];roots=[];diff={}
 n=len(Q)
 for i,j in itertools.combinations(range(n),2):
  p=Q[i]-Q[j];diff[i,j]=p
  for (l,r),k in p.intervals(eps=s.Rational(1,10**85)):
   roots.append((l,r,[(i,j)],k))
 roots.sort(key=lambda v:(v[0],v[1]));groups=[]
 for l,r,ids,k in roots:
  if groups and l<=groups[-1][1]:
   a,b,old=groups[-1];L=max(a,l);R=min(b,r)
   g=s.gcd(diff[ids[0]],diff[old[0]]);assert L<=R and (g.eval(L)==0 if L==R else g.count_roots(L,R)==1)
   groups[-1]=(L,R,old+ids)
  else:groups.append((l,r,ids))
 T=[groups[0][0]-1]+[(u[1]+v[0])/2 for u,v in zip(groups,groups[1:])]+[groups[-1][1]+1];W=[]
 for t in T:
  val=[p.eval(t) for p in Q];j=max(range(n),key=val.__getitem__);assert all(val[j]>v for i,v in enumerate(val) if i!=j)
  if not W or W[-1]!=j:W.append(j)
 return W,len(roots),len(groups)
for n in list(range(4,14))+[16,20,30]:
 P,times,want,eta,e,gap=construct(n);W,roots,groups=word(P);assert len(W)>=5*n-8 and len(W)<=5*n-7
 ss=''.join(chr(65+i) for i in W);min_gap=str(gap)
 print(json.dumps(dict(n=n,eta=str(eta),epsilon=str(e),sample_length=len(want),literal_length=len(W),pair_root_instances=roots,root_groups=groups,cells=groups+1,min_gap_sign=1,word=ss)),flush=True)
 if n in [13,20,30]:
  D=math.lcm(*(v.denominator for q in P for v in q),*(v.denominator for v in times));data=dict(n=n,word=ss,sample_word=''.join(chr(65+i) for i in want),D=str(D),times=[str(int(t*D)) for t in times],coeff=[[str(int(v*D)) for v in q] for q in P],sample_gap=str(gap))
  open('rank3-doublefan-%d.json'%n,'w').write(json.dumps(data)+'\n')
