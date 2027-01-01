from fractions import Fraction as F
from math import isqrt
from itertools import product,combinations
import random,json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def basepoints(g):
 C=g**6+g**4+g*g+1;M=64*g*(C+g**4+1)
 p=[]
 for t in range(1,g+1):
  a=C+t**4-F(t*t+t**4+t**6,4)
  ck(a>0);v=a*M*M;ck(v.denominator==1)
  z=F(isqrt(v.numerator),M);p.append((F(-t,2),F(-t*t,2),F(-t**3,2),z))
 return p
def queries(g):
 eta=F(1,4*g)
 for i,j in combinations(range(1,g+1),2):
  c1=-2*i*j*(i+j);c2=i*i+4*i*j+j*j;c3=-2*(i+j)
  for sig in (-1,1):
   yield ((i-1,j-1) if sig<0 else (j-1,i-1)),(F(c1)+sig*eta,F(c2),F(c3),F(0))
def dist(p,q):return sum((a-b)**2 for a,b in zip(p,q))
stats=dict(line_banks=0,line_sources=0,line_scales=0,cluster_banks=0,cluster_pair_queries=0,cluster_actual_distances=0,cluster_required_source_groups=0,cell_banks=0,cell_interior_checks=0)
for n in list(range(16,72))+[83,128,257,512]:
 for s in sorted(set([1,2,3,n//2,n//3,n//4,n//8]+[2**i for i in range(n.bit_length()) if 2**i<=n//2])):
  if s<1 or s>n//2:continue
  stats['line_banks']+=1
  for i in range(n//4):
   t=2*((s+4)//4);used=set();sz=0
   while i+2*t<n:
    q=i+t;order=sorted(range(n),key=lambda j:((j-q)**2,j))
    ck(order[2*t-1]==i);ck(2*t>s)
    top=set(order[:t]);ck(all(i+t//2<=j<=i+3*t//2 for j in top));ck(not(used&top))
    used|=top;t*=4;sz+=1;stats['line_scales']+=1
   ck(sz>=1);ck(4**(sz+2)*s>=n);stats['line_sources']+=1
for g,s,rem in [(g,s,r) for g in range(2,11) for s in range(1,7) for r in sorted(set([0,s-1]))]+[(12,7,0),(16,4,3),(18,2,1),(24,3,2)]:
 p=basepoints(g);qs=list(queries(g));gap=F(10**100);rmax=max(v[3] for v in p)
 for (a,b),q in qs:
  ds=[dist(v,q) for v in p];o=sorted(range(g),key=ds.__getitem__)
  ck(o[:2]==[b,a]);gap=min(gap,min(ds[j]-ds[i] for i,j in zip(o,o[1:]) if ds[j]>ds[i]))
 ck(gap>0)
 # The only needed margins are from B to A, and A to all remaining labels. Above includes any positive margin, conservative.
 delta=min(F(1),gap)/(100*s*(1+rmax))
 stock=[v[:3]+(v[3]+(j+1)*delta,) for v in p for j in range(s)]
 maxbase=max(dist(v,q) for v in stock for _,q in qs)
 M=1+maxbase.numerator//maxbase.denominator
 stock+= [(F(0),F(0),F(0),F(M+j+1)) for j in range(rem)]
 n=len(stock);req={}
 for (a,b),q in qs:
  ds=[dist(v,q) for v in stock];o=sorted(range(n),key=ds.__getitem__)
  B=set(range(b*s,(b+1)*s));A=set(range(a*s,(a+1)*s))
  ck(set(o[:s])==B);ck(set(o[s:2*s])==A)
  ck(ds[o[s-1]]<ds[o[s]])
  if n>2*s:ck(ds[o[2*s-1]]<ds[o[2*s]])
  for i in A:
   R=o.index(i)+1;ck(s<R<=2*s);ck(set(o[:R//2])<=B);req.setdefault(i,set()).add(b)
   stats['cluster_required_source_groups']+=1
  stats['cluster_pair_queries']+=1;stats['cluster_actual_distances']+=n
 ck(all(len(v)==g-1 for v in req.values()));ck(len(req)==g*s)
 ck(8*s*sum(map(len,req.values()))>=n*n);stats['cluster_banks']+=1
rng=random.Random(87125)
for k in (1,2,3,4,5):
 for repeat in range(60):
  planes=[(tuple(rng.randrange(-4,5) for _ in range(k)),rng.randrange(-9,10)) for _ in range(24)]
  # Cells are genuine bounded (non-downward) boxes in arrangement space, with all signs exact at corners.
  lo=[rng.randrange(-6,2) for _ in range(k+1)];hi=[l+rng.randrange(1,5) for l in lo]
  corners=list(product(*[(lo[i],hi[i]) for i in range(k+1)]))
  def sign(plane,p):return p[-1]-plane[1]-sum(a*x for a,x in zip(plane[0],p[:-1]))
  crossing=set();below=set();other=set()
  for j,h in enumerate(planes):
   vals=[sign(h,p) for p in corners]
   if min(vals)<0<max(vals):crossing.add(j)
   elif min(vals)>=0 and max(vals)>0:below.add(j)
   else:other.add(j)
  levels=[]
  for _ in range(25):
   q=[F(l)+F(rng.randrange(1,12),12)*(u-l) for l,u in zip(lo,hi)]
   pre={j for j,h in enumerate(planes) if sign(h,q)>0}
   ck(below<=pre<=below|crossing);levels.append(len(pre));stats['cell_interior_checks']+=1
  ck(len(below)<=min(levels));stats['cell_banks']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
