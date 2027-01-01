import json,random,itertools
from fractions import Fraction as F
from pathlib import Path
if 'CERT' not in globals():CERT=json.loads(Path(__file__).with_name('certificate.json').read_text())
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def add(a,b):return a[0]+b[0],a[1]+b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def n2(a):return dot(a,a)
def d2(a,b):return n2(sub(a,b))
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def meet(e,f):
 if e==f:return False
 common=set(e)&set(f)
 if common:
   a=next(iter(common));b=next(v for v in e if v!=a);c=next(v for v in f if v!=a)
   return det(sub(b,a),sub(c,a))==0 and dot(sub(b,a),sub(c,a))>0
 a,b=e;c,d=f
 if max(a[0],b[0])<min(c[0],d[0]) or max(c[0],d[0])<min(a[0],b[0]) or max(a[1],b[1])<min(c[1],d[1]) or max(c[1],d[1])<min(a[1],b[1]):return False
 return det(sub(b,a),sub(c,a))*det(sub(b,a),sub(d,a))<=0 and det(sub(d,c),sub(a,c))*det(sub(d,c),sub(b,c))<=0
def run():
 rng=random.Random(60740);stats={k:0 for k in ('core_banks','labels','perturbation_trials','pair_distances','old_order_checks','noncollinear_triples','plane_pair_checks','sphere_order_checks','klein_order_checks','projective_arc_checks','shrink_rounds')}
 for typ,rec in CERT.items():
  ports=[tuple(map(tuple,e)) for e in rec['ports']]
  lists=[[tuple(map(tuple,e)) for e in rec[k]]+ports for k in ('P0','P1')]
  P=sorted(set(v for L in lists for e in L for v in e));n=len(P)
  pairs=list(itertools.combinations(P,2));triples=list(itertools.combinations(P,3))
  scale=10**7
  orig=sorted(pairs,key=lambda e:d2(*e))
  for trial in range(1,1000):
    Q={p:tuple(scale*x+rng.randrange(-1000,1001) for x in p) for p in P}
    ds={e:d2(Q[e[0]],Q[e[1]]) for e in pairs}
    if len(set(ds.values()))!=len(ds):continue
    if any(det(sub(Q[b],Q[a]),sub(Q[c],Q[a]))==0 for a,b,c in triples):continue
    oldok=all(d2(*e)==d2(*f) or ds[e]<ds[f] for e,f in zip(orig,orig[1:]))
    if not oldok:continue
    if any(meet(tuple(Q[a] for a in e),tuple(Q[a] for a in f)) for L in lists for e,f in itertools.combinations(L,2)):continue
    break
  else:raise AssertionError('no perturbation')
  stats['core_banks']+=1;stats['labels']+=n;stats['perturbation_trials']+=trial;stats['pair_distances']+=len(ds);stats['old_order_checks']+=len(orig)-1
  stats['noncollinear_triples']+=len(triples)
  for L in lists:
    for e,f in itertools.combinations(L,2):
      assert not meet(tuple(Q[a] for a in e),tuple(Q[a] for a in f));stats['plane_pair_checks']+=1
    for a,b in L:
      # Positive projective combination of the homogeneous endpoint rays
      # (t scaled coordinates,1) lies on their great/ hyperbolic plane.
      # Projective midpoint samples dehomogenize to exact straight segment.
      u=Q[a];v=Q[b]
      for t in (F(1,3),F(2,3)):
        z=tuple((1-t)*u[i]+t*v[i] for i in range(2))
        assert det(sub(z,u),sub(v,u))==0 and dot(sub(z,u),sub(z,v))<0
        stats['projective_arc_checks']+=2
  order=sorted(pairs,key=lambda e:ds[e]);Nmax=max(n2(q) for q in Q.values())
  # t below inverse coordinate size initially, then shrink until entire rank order.
  t2=F(1,2**(Nmax.bit_length()+4))
  def metric(e,sign):
     a,b=map(Q.get,e);top=1+sign*t2*dot(a,b);den=(1+sign*t2*n2(a))*(1+sign*t2*n2(b))
     assert top>0 and den>0
     assert (1-t2*n2(a))>0 and (1-t2*n2(b))>0
     return top*top/den
  rounds=0
  while True:
     A=[metric(e,1) for e in order];H=[metric(e,-1) for e in order]
     if all(a>b for a,b in zip(A,A[1:])) and all(a<b for a,b in zip(H,H[1:])):break
     t2/=4;rounds+=1;assert rounds<200
  stats['shrink_rounds']+=rounds;stats['sphere_order_checks']+=len(A)-1;stats['klein_order_checks']+=len(H)-1
  for m in A:assert 0<m<1
  for m in H:assert m>1
 print(json.dumps(stats,sort_keys=True,indent=2))
if __name__=='__main__':run()
