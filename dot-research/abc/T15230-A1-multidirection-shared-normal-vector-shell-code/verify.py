import random,itertools,bisect,json,math
from fractions import Fraction as F
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm2(a):return dot(a,a)
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(t,a):return tuple(t*x for x in a)
def stereo(t):
 r=norm2(t);return ((1-r)/(1+r),)+tuple(2*x/(1+r) for x in t)
def unit_bank(b,rng,n=30):
 S=[]
 for j in range(b):
  for s in [-1,1]:S.append(tuple(F(s) if i==j else F(0) for i in range(b)))
 for _ in range(n):
  t=tuple(F(rng.randrange(-5,6),rng.randrange(1,6)) for j in range(b-1))
  S.append(stereo(t))
 S=list(dict.fromkeys(S));assert all(norm2(v)==1 for v in S)
 return S
def geo(R):
 A=[F(0)]
 while A[-1]<R:A.append(min(R,2*A[-1]+1))
 return A
def shared_code(P,B,delta,sigma,R):
 d=delta-sigma;A=geo(R);C={};out=[]
 for t,v in P:
  aa=2*d*t/B
  if aa>=R:out.append(None);continue
  j=bisect.bisect_right(A,aa)-1;a,b=A[j],A[j+1]
  eta2=B*(a+1)/(delta*sigma)
  assert 0<=a<=aa<=b and b<=2*a+1
  S=C.setdefault(j,[])
  k=next((k for k,u in enumerate(S) if norm2(sub(u,v))<=eta2),None)
  if k is None:k=len(S);S.append(v)
  assert norm2(sub(S[k],v))<=eta2
  out.append((j,k))
 return A,C,out
def checks():
 rng=random.Random(9012);stats={'banks':0,'residuals':0,'score_checks':0,'shell_score_bounds':0,'outcomes':0,'reads':0,'same_code_directions':0,'shared_centers':0}
 for b in [2,3,4,5]:
  V=unit_bank(b,rng);N=V[:min(12,len(V))]
  for delta,sigma in [(F(2),F(1)),(F(3,2),F(1)),(F(5),F(2))]:
   d=delta-sigma;f=lambda t:2*d*t+t*t
   for B in [F(1,256),F(1,1024)]:
    R=F(12);tmax=B*R/(2*d);assert tmax<sigma/2
    P=[]
    for i in range(80):
     t=tmax*F(rng.randrange(0,64),64) if i%3 else sigma*F(rng.randrange(0,65),64)
     P.append((t,rng.choice(V)))
    A,C,J=shared_code(P,B,delta,sigma,R);stats['banks']+=1;stats['residuals']+=len(P);stats['same_code_directions']+=len(N);stats['shared_centers']+=sum(len(z) for z in C.values())
    rad=[F(rng.randrange(0,100),64) for p in P];ids=list(range(len(P)));rng.shuffle(ids)
    cr=F(2*d+sigma,2*d);Cbound=max(2*cr+6,F(8),cr+6)
    for n in N:
     L=[];S=[]
     for i,((t,v),code) in enumerate(zip(P,J)):
      e=mul(sigma-t,v);true=norm2(sub(mul(delta,n),e))-d*d
      assert true==f(t)+delta*(sigma-t)*norm2(sub(n,v))
      if code is None:low=f(tmax)
      else:
       j,k=code;a,b0=A[j],A[j+1];ta=B*a/(2*d);tb=B*b0/(2*d);rmin=sigma-tb;assert rmin>=sigma/2
       u=C[j][k];eta2=B*(a+1)/(delta*sigma)
       low=f(ta)+delta*rmin*max(F(0),norm2(sub(n,u))/2-eta2)
       assert true<=Cbound*low+Cbound*B;stats['shell_score_bounds']+=1
      assert low<=true;stats['score_checks']+=1
      L.append((rad[i]+low,ids[i]));S.append((rad[i]+true,ids[i]))
     full=sorted(S);order=sorted(range(len(P)),key=lambda j:L[j])
     for k in [1,3,10,40]:
      seen=[]
      for j in order:
       if len(seen)>=k and L[j]>seen[k-1]:break
       bisect.insort(seen,S[j])
      assert seen[:k]==full[:k]
      assert len(seen)==sum(z<=full[k-1] for z in L)
      stats['outcomes']+=1;stats['reads']+=len(seen)
 return stats
def charts():
 rng=random.Random(8100);n=0
 for b in range(2,8):
  V=unit_bank(b,rng,50)
  for v in V:
   j=max(range(b),key=lambda i:abs(v[i]));a=[x/abs(v[j]) for x in v]
   assert abs(a[j])==1 and norm2(a)>=1 and all(abs(x)<=1 for x in a)
   for M in [2,5,17,70]:
    # grid rounding in raw chart coords, normalized map is 2-Lipschitz for norms>=1.
    z=[x if i==j else F(round(x*M),M) for i,x in enumerate(a)]
    assert norm2(z)>=1 and all(abs(x)<=1 for x in z)
    assert norm2(sub(a,z))<=F(b-1,4*M*M)
    n+=1
 return n
def shells():
 n=0
 for b in range(2,20):
  for sig in [F(1,3),F(1),F(3)]:
   for j in range(2,40):
    t=sig/j;pi=1-(1-t/sig)**b
    assert t/sig<=pi<=b*t/sig;n+=1
 return n
print(json.dumps({'shared':checks(),'chart_mesh':charts(),'shell_probabilities':shells()},sort_keys=True))
