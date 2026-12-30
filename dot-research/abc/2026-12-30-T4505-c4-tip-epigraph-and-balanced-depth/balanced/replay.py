
from fractions import Fraction as Q
from random import Random
from collections import defaultdict
from itertools import product
from math import ceil,floor,lcm
rng=Random(66521)
def dyadic_sets_int(xs,h):
 # xs exact integer grid (after common dyadic scaling if needed).
 # Signed origin grid, high enough that at most two roots remain.
 out=set();top=max(1,max(abs(x) for x in xs).bit_length()+1)
 for lev in range(top+1):
  D=defaultdict(set)
  for i,x in enumerate(xs):D[x>>lev].add(i)
  out.update(frozenset(B) for B in D.values() if len(B)>=h)
 return out
def compress(Bs,h,n):
 # Laminar forest, omitted all sets of weight<h.
 Bs=sorted(Bs,key=lambda B:(len(B),tuple(sorted(B))))
 par={};child={B:[] for B in Bs}
 for i,B in enumerate(Bs):
  C=next((C for C in Bs[i+1:] if B<C),None);par[B]=C
  if C is not None:child[C].append(B)
 roots=[B for B in Bs if par[B] is None]
 leaves=[B for B in Bs if not child[B]];branch=[B for B in Bs if len(child[B])>=2]
 assert sum(len(B) for B in leaves)<=n
 assert len(branch)<=len(leaves)
 reps=set(leaves+branch);maps={B:B for B in reps};charge=set();groups=0;chains=0
 for B in Bs:
  if len(child[B])!=1:continue
  if par[B] is not None and len(child[par[B]])==1:continue
  C=B;chain=[]
  while len(child[C])==1:
   chain.append(C);C=child[C][0]
  chains+=1
  i=0
  while i<len(chain):
   j=i
   while j+1<len(chain) and len(chain[i])-len(chain[j+1])<=h//2:j+=1
   R=chain[j];reps.add(R);groups+=1
   for z in chain[i:j+1]:maps[z]=R
   if j+1<len(chain):
    lost=chain[i]-chain[j+1]
    assert len(lost)>h//2 and not charge.intersection(lost)
    charge.update(lost)
   i=j+1
 assert set(maps)==set(Bs)
 for B,C in maps.items():assert C<=B and len(B-C)<=h//2 and C in reps
 assert len(reps)<=8*n/h+2
 assert len(reps)<=len(Bs)
 return reps,maps,len(charge),chains
banks=blocks=repcount=charges=mapped=0
for n in (17,32,63,128):
 for xs in ([rng.randrange(-2**20,2**20) for _ in range(n)],
            [2**(3*i) for i in range(n)],
            [rng.randrange(0,2**8)*2**100+rng.randrange(0,2**8) for _ in range(n)],
            [2**(i//3)*(-1 if i%2 else 1) for i in range(n)]):
  for h in (4,5,8,12):
   Bs=dyadic_sets_int(xs,h);R,M,C,chains=compress(Bs,h,n)
   banks+=1;blocks+=len(Bs);repcount+=len(R);mapped+=len(M);charges+=C
print("exact laminar compression banks",banks,"original heavy blocks",blocks,"representatives",repcount,"mapped subset controls",mapped,"disjoint charged labels",charges)
# Depth compression extreme: same heavy threshold, a balanced dyadic
# geometric stock versus a raw physical singleton comb with huge gaps.
for typ,xs in (("balanced",list(range(128))),("physical-comb",[2**(10*i) for i in range(128)])):
 Bs=dyadic_sets_int(xs,4);R,M,C,chains=compress(Bs,4,128)
 print("actual weighted representative depth",typ,Q(sum(len(b) for b in R),128),"reps",len(R))
# Actual ellipse tip to dyadic block: lambda=2, a=kappa^3,b=kappa.
# u0=7/25, gamma=1/25, gamma'=gamma/8=1/200.
# True epigraph extension beyond z0 exceeds gamma a exactly, so within
# the block's x cutoff every admitted point is genuine ellipse geometry.
def belongs(x,y,a,b,l,t):return (x-(l+a))**2/a**2+(y-t)**2/b**2<=1
def capcheck(x,y,a,b,l,t):
 # algebraic equivalent to the exact continued epigraph AND x cutoff.
 # At x below or equal cap, positive branch can be squared exactly.
 z=abs(y-t);w=x-l;gamma=Q(1,25)
 if z>b*Q(7,25) or w<0 or w>gamma*a:return False
 return (1-w/a)**2+(z/b)**2<=1
tipbanks=tiphits=chosen=checks=0
for k in (Q(1,4),Q(1),Q(3),Q(8),Q(16)):
 a=k**3;b=k;gamma=Q(1,25);gp=gamma/8
 L=Q(1)
 while L>gamma*a/2:L/=2
 while 2*L<=gamma*a/2:L*=2
 assert gamma*a/4<L<=gamma*a/2
 for bank in range(12):
  l=Q(rng.randrange(-200,200),37)*a;t=Q(rng.randrange(-100,100),19)*b
  P=[]
  for i in range(24):
   x=l+gp*a*Q(rng.randint(1,100),100)
   y=t+b*Q(rng.randint(-100,100),1000000)
   P.append((x,y))
  for i in range(20):
   x=l+gamma*a*Q(rng.randrange(-100,300),100)
   y=t+b*Q(rng.randrange(-1000,1000),1000)
   P.append((x,y))
  ids=[i for i,(x,y) in enumerate(P) if l<=x<=l+gp*a and belongs(x,y,a,b,l,t)]
  assert len(ids)>=24
  hits=defaultdict(list)
  for i in ids:hits[floor(P[i][0]/L)].append(i)
  assert len(hits)<=2
  j,marks=max(hits.items(),key=lambda z:len(z[1]));assert len(marks)*2>=len(ids)
  assert (j+1)*L<=l+gp*a+L<=l+gamma*a
  for i,(x,y) in enumerate(P):
   if floor(x/L)==j:
    assert capcheck(x,y,a,b,l,t)==belongs(x,y,a,b,l,t);checks+=1
  assert all(capcheck(*P[i],a,b,l,t) for i in marks)
  tipbanks+=1;tiphits+=len(ids);chosen+=len(marks)
print("true tip to physical dyadic blocks",tipbanks,"actual tip hits",tiphits,"chosen block hits",chosen,"exact accepted/rejected identities",checks)
# Balanced-record physical lower controls. a_j exactly dyadic powers,
# b_j=a_j^((lambda-1)/(lambda+1)); choose exponents divisible by denominator.
lowbanks=records=rowscores=targethits=prefixchecks=tipdepths=0
for lam,T,r in ((Q(3,2),5,1),(Q(2),5,2),(Q(5,2),3,2),(Q(1,2),5,1)):
 slope=(lam-1)/(lam+1)
 ex=[0];ca=[];cb=[];cs=[]
 for j in range(T):
  if j>0:
   m=ex[-1]+1
   while m%slope.denominator:m+=1
   while True:
    a=Q(2)**m;b=Q(2)**int(m*slope)
    c=b*Q(1,8**(j+2)) if slope<0 else Q(1,8**(j+2))
    if a*(c/b)**2>=16*ca[-1]:break
    m+=slope.denominator
   ex.append(m)
  a=Q(2)**ex[j];b=Q(2)**int(ex[j]*slope)
  c=b*Q(1,8**(j+2)) if slope<0 else Q(1,8**(j+2))
  ca.append(a);cb.append(b);cs.append(c)
  assert c<=b/8 and (j==0 or c<=cs[-2]/8 and a*(c/b)**2>=16*ca[-2])
 V=2**(T-1);N=4*r*V;groups=[i//(4*r) for i in range(N)];prefix=[0]*N;queries=[]
 for stage in range(1,T+1):
  D=defaultdict(list)
  for u in range(N):D[(groups[u]>>(stage-1),prefix[u])].append(u)
  for (bucket,pre),v in D.items():
   assert len(v)==4*r;rng.shuffle(v)
   j=T-stage
   for h in (0,1):
    ids=v[2*r*h:2*r*(h+1)];pre2=2*pre+h
    for u in ids:prefix[u]=pre2
    queries.append((j,pre2*2**j,bucket*2**(stage-1),set(ids)))
  # Every horizontal high-prefix class has equal weight, exact.
  cnt=defaultdict(int)
  for u in prefix:cnt[u]+=1
  assert len(cnt)==2**stage and set(cnt.values())=={N//2**stage}
  prefixchecks+=len(cnt)
 def X(u):return sum(4*ca[h] for h in range(T) if (u>>h)&1)
 def Y(v):return sum(4*cs[T-1-h] for h in range(T-1) if (v>>h)&1)
 P=[(X(prefix[u]),Y(groups[u])+cs[-1]*Q(u+1,100*(N+1))) for u in range(N)]
 assert len(set(P))==N and all(x.denominator==1 for x,y in P)
 for j,p,q,ids in queries:
  a,b,c=ca[j],cb[j],cs[j];Delta=a*(c/b)**2;l=X(p)-Delta;t=Y(q)
  obs=set()
  for u,(x,y) in enumerate(P):
   rho=(x-(l+a))**2/a**2+(y-t)**2/b**2
   assert rho!=1
   if rho<1:
    obs.add(u);assert Q(0)<(x-l)/a<Q(1,200);tipdepths+=1
   rowscores+=1
  assert obs==ids;targethits+=len(obs)
 # Each changing dyadic label block is exactly a prefix class of the
 # designated digit positions. All other dyadic levels repeat its set.
 for i in range(T+1):
  blocks=defaultdict(int)
  lev=ex[T-i-1]+3 if i<T else 0
  # At prefix i, drop all bits up to the largest free bit.
  for x,y in P:blocks[int(x)>>lev]+=1
  assert len(blocks)==2**i and set(blocks.values())=={N//2**i}
  prefixchecks+=len(blocks)
 lowbanks+=1;records+=N
 print("actual balanced row-record lower bank",lam,"depth",T,"records",N,"queries",len(queries),"dyadic prefix depth",T)
print("balanced actual geometry banks",lowbanks,"records",records,"strict score comparisons",rowscores,"true child-label incidences",targethits,"exact equal-mass prefix checks",prefixchecks,"strict true shallow-tip depth checks",tipdepths)
print("PASS true tip geometry, dyadic representative compression and balanced-prefix controls")
