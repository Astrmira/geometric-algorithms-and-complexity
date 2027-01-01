import random,itertools,math,json,bisect
from fractions import Fraction as F
def geometric(D):
 A=[F(0)]
 while A[-1]<D:A.append(min(D,2*A[-1]+1))
 return A
def logstar2(x):
 n=0
 while x>1:x=(x-1).bit_length();n+=1
 return n
def tower(D,half=False):
 # Exact base-2 model of clipped exp(c x^a) for a=1 or 1/2, c fixed.
 A=[0,min(D,2**16 if half else 128)]
 while A[-1]<D:
  x=A[-1];p=(math.isqrt(x) if half else x)//4
  z=D if p>=D.bit_length() else min(D,1<<p)
  assert z>x;A.append(z)
 return A
def tower_controls():
 n=0;rows=[]
 for half in [False,True]:
  # two untruncated steps dominate 2^x at these large starting scales
  for k in range(16,23):
   x=2**k;p=(math.isqrt(x) if half else x)//4
   # If p huge, compare F(F(x)) exponent symbolically.
   if half:
    y=1<<p;v=math.isqrt(y)//4;assert v>=x
   else:assert p>= (4*x).bit_length()
   n+=1
  for m in [4,8,16,32,64,128,256,1024,4096,16384,65536]:
   D=1<<m;A=tower(D,half)
   assert len(A)-1<=2*logstar2(D)+2
   rows.append({'half':half,'D_log2':m,'bins':len(A)-1,'logstar2':logstar2(D)})
 return rows,n
def scans():
 rng=random.Random(7125);banks=0;outcomes=0;reads=0;geos=0
 for q in [1,2,3]:
  for m in [2,3]:
   h=F(4,2**((q+2)*m));s=h;d=F(1);rho=F(4,2**((q+1)*m));B=rho*rho;D=(rho/h)**q;kap=B/(4*d*d)
   assert kap*D==s/d<=1
   P=list(itertools.product(range(-2,3),repeat=q));rad=[sum((h/rho*x)**2 for x in p) for p in P]
   ids=list(range(len(P)));rng.shuffle(ids)
   for ty,A in [('geo',geometric(D)),('tower1',list(map(F,tower(int(D),False)))),('towerhalf',list(map(F,tower(int(D),True))))]:
    for _ in range(5):
     W=[D*F(rng.randrange(513),512) for p in P]
     L=[];U=[];S=[]
     for r,w,i in zip(rad,W,ids):
      j=min(len(A)-2,bisect.bisect_right(A,w)-1);a,b=A[j],A[j+1]
      assert a<=w<=b
      l=r+a+kap*a*a;u=r+b+kap*b*b;v=r+w+kap*w*w
      assert l<=v<=u
      if ty=='geo':assert b<=2*a+1 and v<=4*l+2;geos+=1
      L.append((l,i));U.append((u,i));S.append((v,i))
     Xsorted=sorted(S);order=sorted(range(len(P)),key=lambda j:L[j]);banks+=1
     for k in [1,2,3,len(P)//2,len(P)]:
      seen=[]
      for j in order:
       if len(seen)>=k and L[j]>seen[k-1]:break
       bisect.insort(seen,S[j])
      assert seen[:k]==Xsorted[:k]
      assert len(seen)==sum(a<=Xsorted[k-1] for a in L)
      outcomes+=1;reads+=len(seen)
 return dict(banks=banks,outcomes=outcomes,reads=reads,geometric_score_bounds=geos)
def lower_events():
 # Exact finite product witness lower, using the relaxed linear-score
 # low-probability upper p_i <= (T-r_i^2)_+/D for actual nonnegative quadratic slack.
 n=0;sites=0
 for q in [1,2]:
  for mesh in [4,8]:
   D=mesh**q
   P=list(itertools.product(range(-2*mesh,2*mesh+1),repeat=q))
   r=[F(sum(x*x for x in p),mesh*mesh) for p in P]
   near=[j for j,v in enumerate(r) if v<=1]
   # Use bins with a<=D/8 and b>2a+2 when possible.
   for a in [F(0),F(1,4),F(D,8)]:
    T=2*a+1
    if T>D/2:continue
    for b in [min(F(D),2*a+3),F(D)]:
     l=max(F(0),b-2*a-2)
     if not l:continue
     upper=[max(F(0),T-v)/D for v in r];assert all(0<=p<=F(1,2) for p in upper)
     prod=F(1)
     for p in upper:prod*=1-p
     # actual p_i are <=upper. if high W in [2a+2,b] occurs,
     # the event forbids low scores at all OTHER sites, so product without i.
     V=sum((l/D*prod/(1-upper[i]) for i in near),F(0))
     assert V>=len(near)*l/D*prod
     # Algebra of lower normalized threshold at a near site, kappa D<=1.
     kap=F(1,D)
     assert all(r[i]+a+kap*a*a<=T for i in near)
     assert 2*a+2>T
     n+=1;sites+=len(P)
 return dict(banks=n,site_instances=sites)
R,T=tower_controls()
print(json.dumps({'tower':R,'two_step_checks':T,'scans':scans(),'lower_events':lower_events()},sort_keys=True))
