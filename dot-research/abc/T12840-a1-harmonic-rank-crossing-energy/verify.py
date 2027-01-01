from fractions import Fraction as F
from itertools import combinations
from math import comb
import random,json
checks=0
def ck(v):
 global checks
 checks+=1
 assert v
def C(n,k):return comb(n,k) if 0<=k<=n else 0
def minseq(o,S):return [next(x for x in z if x in S) for z in o]
def switches(z):return sum(a!=b for a,b in zip(z,z[1:]))
def exact(n,r,levels):return sum(F(C(n-l-2,r-2),C(n,r)) for l in levels)
stats=dict(adjacent_banks=0,adjacent_events=0,all_sample_subsets=0,expected_switches_cases=0,dyadic_energy_cases=0,dyadic_terms=0,linear_generic_banks=0,generic_crossing_events=0,generic_tie_order_reps=0)
rng=random.Random(20270101)
for n in range(2,13):
 for rep in range(8):
  p=rng.sample(range(n),n);o=[tuple(p)];lv=[]
  for j in range(27+10*rep):
   k=rng.randrange(n-1);p[k],p[k+1]=p[k+1],p[k];o.append(tuple(p));lv.append(k)
  for r in range(1,n+1):
   total=0
   for S0 in combinations(range(n),r):
    S=set(S0);seq=minseq(o,S);value=switches(seq)
    actual=sum(o[k][l] in S and o[k][l+1] in S and not(S&set(o[k][:l])) for k,l in enumerate(lv))
    ck(value==actual);total+=value;stats['all_sample_subsets']+=1
   ck(F(total,C(n,r))==exact(n,r,lv));stats['expected_switches_cases']+=1
  stats['adjacent_banks']+=1;stats['adjacent_events']+=len(lv)
maxv=F(0)
for n in list(range(6,111))+[128,160,200,256,512,1024]:
 ss=sorted(set([1,2,n//2,n//3,n//4]+[2**j for j in range(n.bit_length()) if 2**j<=n//2]))
 for s in ss:
  t=s+1;T=[]
  while t<=n//6:T.append((t,(n+6*t-1)//(6*t)+2));t*=2
  for l in range(n-1):
   y=sum(F(t*C(n-l-2,r-2),C(n,r)) for t,r in T)
   x=y*(s+l);ck(x<=1000);maxv=max(maxv,x);stats['dyadic_energy_cases']+=1;stats['dyadic_terms']+=len(T)
def orders(lines):
 roots=sorted({F(b2-b,a-a2) for i,(a,b) in enumerate(lines) for a2,b2 in lines[:i] if a!=a2})
 if not roots:return [(F(0),tuple(sorted(range(len(lines)),key=lambda j:(lines[j][1],j))))]
 q=[roots[0]-1]+[x for j,r in enumerate(roots) for x in ([r,(r+roots[j+1])/2] if j+1<len(roots) else [r,r+1])]
 return [(x,tuple(sorted(range(len(lines)),key=lambda j:(lines[j][0]*x+lines[j][1],j)))) for x in q]
for n in range(3,18):
 for rep in range(8):
  lines=[(F(rng.randrange(-4,5)),F(rng.randrange(-4,5))) for _ in range(n)];orig=orders(lines)
  gaps=[abs(a*x+b-(c*x+d)) for x,o in orig for (a,b),(c,d) in combinations(lines,2) if a*x+b!=c*x+d]
  eps=min(gaps,default=F(1))/(10*n);V=[];roots=set()
  for j,(a,b) in enumerate(lines):
   off=eps*j
   h=1
   while True:
    z=b+off+eps/F(10*h)
    bad=any(a==c and z==d for c,d in V)
    new=[F(d-z,a-c) for c,d in V if a!=c]
    if not bad and len(set(new))==len(new) and not(roots&set(new)):break
    h+=1
   V.append((a,z));roots.update(new)
  for x,o in orig:ck(tuple(sorted(range(n),key=lambda j:V[j][0]*x+V[j][1]))==o)
  neworders=[o for x,o in orders(V)];seq=[]
  for o in neworders:
   if not seq or seq[-1]!=o:seq.append(o)
  levels=[]
  for a,b in zip(seq,seq[1:]):
   pos=[k for k in range(n) if a[k]!=b[k]];ck(len(pos)==2 and pos[1]==pos[0]+1);k=pos[0];ck(a[k]==b[k+1] and a[k+1]==b[k]);levels.append(k)
  ck(len(levels)==len(roots));stats['linear_generic_banks']+=1;stats['generic_crossing_events']+=len(levels);stats['generic_tie_order_reps']+=len(orig)
print(json.dumps(dict(checks=checks,stats=stats,max_harmonic_product=str(maxv)),sort_keys=True))
