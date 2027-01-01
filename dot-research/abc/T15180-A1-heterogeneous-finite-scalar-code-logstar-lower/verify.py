import random,itertools,bisect,json
from fractions import Fraction as F
def inf_refinement():
 rng=random.Random(40112);banks=0;label_checks=0;outcomes=0;oldreads=0;newreads=0;challengers=0
 # finite rational discretization of W support, arbitrary disjoint non-contiguous fibers.
 D=F(8);grid=[D*F(i,128) for i in range(129)]
 for q in [1,2,3]:
  P=list(itertools.product(range(-1,2),repeat=q));rad=[F(sum(x*x for x in p),4) for p in P];ids=list(range(len(P)));rng.shuffle(ids)
  for ty in ['common','hetero']:
   for _ in range(12):
    common=[rng.randrange(7) for w in grid]
    old=[];new=[];actual=[];alts=[]
    for i,r in enumerate(rad):
     E=common if ty=='common' else [rng.randrange(3+i%7) for w in grid]
     a={z:min(w for w,c in zip(grid,E) if c==z) for z in set(E)}
     C=sorted(set(a.values()))
     j=rng.randrange(len(grid));w=grid[j];low=a[E[j]];high=C[bisect.bisect_right(C,w)-1]
     assert low<=high<=w and len(C)<=len(set(E))
     f=lambda t:r+t+t*t/(2*D)
     old.append((f(low),ids[i]));new.append((f(high),ids[i]));actual.append((f(w),ids[i]));alts.append(low)
     assert E[grid.index(low)]==E[j]
     label_checks+=1
    for k in [1,2,len(P)//2,len(P)]:
     T=sorted(actual)[k-1];O={i for z,i in sorted(actual)[:k]}
     A={i for z,i in old if (z,i)<=T};B={i for z,i in new if (z,i)<=T}
     assert O<=B<=A
     oldreads+=len(A);newreads+=len(B)
     for j,(z,i) in enumerate(old):
      if i not in O and (z,i)<T:
       alt=actual[:];alt[j]=old[j];assert i in {ii for zz,ii in sorted(alt)[:k]}
       challengers+=1
     outcomes+=1
    banks+=1
 return dict(banks=banks,label_checks=label_checks,outcomes=outcomes,oldreads=oldreads,newreads=newreads,challengers=challengers)
def hetero_events():
 rng=random.Random(8327);banks=0;terms=0;site_checks=0
 for q in [1,2]:
  for mesh in [4,8]:
   D=mesh**q;P=list(itertools.product(range(-2*mesh,2*mesh+1),repeat=q));r=[F(sum(x*x for x in p),mesh*mesh) for p in P]
   near=[j for j,z in enumerate(r) if z<=1]
   # heterogeneous bins, all integer or quarter cuts.
   for _ in range(3):
    total=F(0)
    for j in near:
     A=sorted(set([F(0),F(D)]+[F(rng.randrange(1,4*D),4) for k in range(3+j%3)]))
     prev=F(0);local=F(0)
     for a,b in zip(A,A[1:]):
      T=2*a+1
      if a>D/8 or T>D/2:continue
      if b<=2*a+2:continue
      # Disjoint witness mark intervals for this label.
      assert 2*a+2>=prev and b>a;prev=b
      p=[max(F(0),T-z)/D for z in r];assert all(0<=v<=F(1,2) for v in p)
      # relaxed linear p upper bounds the actual curved quadratic slack event.
      prod=F(1)
      for l,v in enumerate(p):
       if l!=j:prod*=1-v
      w=(b-2*a-2)/D
      assert r[j]+a+a*a/D<=T
      local+=w*prod;terms+=1
     assert 0<=local<=1
     total+=local;site_checks+=1
    assert total<=len(near)
    banks+=1
 return dict(banks=banks,terms=terms,near_site_instances=site_checks)
print(json.dumps({'refinement':inf_refinement(),'heterogeneous_events':hetero_events()},sort_keys=True))
