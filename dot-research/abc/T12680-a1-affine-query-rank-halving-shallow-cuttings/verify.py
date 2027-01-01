from fractions import Fraction as F
from random import Random
from itertools import combinations
import json,heapq
rng=Random(2027010114);checks=0
def ck(x):
 global checks
 checks+=1
 assert x
stats=dict(line_stocks=0,plane_stocks=0,original_order_faces=0,perturbed_order_faces=0,literal_conflict_prisms=0,conflict_lists=0,net_checks=0,navigation_checks=0,topk_pops=0,nearflat_steps=0,ambient_lifts=0,disjoint_lower_windows=0)
def evals(f,q):return [sum(a*b for a,b in zip(x[:-1],q))+x[-1] for x in f]
def order(f,q):
 s=evals(f,q)
 return tuple(sorted(range(len(f)),key=lambda i:(s[i],i)))
def line_reps(f):
 X=set()
 for a,b in combinations(f,2):
  e=a[0]-b[0];c=a[1]-b[1]
  if e:X.add(-c/e)
 X=sorted(X)
 if not X:return [(F(0),)]
 out=set(X+[X[0]-1,X[-1]+1]);out.update((a+b)/2 for a,b in zip(X,X[1:]))
 return [(x,) for x in out]
def plane_reps(f):
 lines=set()
 for v,w in combinations(f,2):
  a,b,c=[v[i]-w[i] for i in range(3)]
  if not(a or b):continue
  d=a or b;lines.add((a/d,b/d,c/d))
 lines=sorted(lines)
 if not lines:return [(F(0),F(0))]
 out=set()
 for a,b,c in lines:
  q0=(-c/a,F(0)) if a else (F(0),-c/b);dr=(b,-a)
  X=set()
  for aa,bb,cc in lines:
   d=aa*dr[0]+bb*dr[1]
   if d:X.add(-(aa*q0[0]+bb*q0[1]+cc)/d)
  X=sorted(X);ts=set(X)
  if X:ts.update([X[0]-1,X[-1]+1]);ts.update((u+v)/2 for u,v in zip(X,X[1:]))
  else:ts.add(F(0))
  xx=set(X)
  for t in ts:
   q=(q0[0]+t*dr[0],q0[1]+t*dr[1]);out.add(q)
   if t in xx:continue
   delta=F(1)
   for aa,bb,cc in lines:
    val=aa*q[0]+bb*q[1]+cc;der=aa*a+bb*b
    if val and der:delta=min(delta,abs(val)/(4*abs(der)))
   for sig in (-1,1):out.add((q[0]+sig*delta*a,q[1]+sig*delta*b))
 return sorted(out)
def make_perturb(f,reps):
 gap=None
 for q in reps:
  s=evals(f,q)
  for i,j in combinations(range(len(f)),2):
   if s[i]!=s[j]:gap=abs(s[i]-s[j]) if gap is None else min(gap,abs(s[i]-s[j]))
 eta=F(1) if gap is None else gap/(4*len(f))
 out=[tuple(v[:-1])+(v[-1]+eta*i,) for i,v in enumerate(f)]
 for q in reps:
  ck(order(f,q)==order(out,q));ck(len(set(evals(out,q)))==len(f))
 return out
def tiny_prism(f,q,C):
 # Literal downward conflict cell over an exact small interval/triangle.
 # Ceiling lies strictly above all prefix planes and below all remaining.
 n=len(f);s=evals(f,q);sc=sorted(s);k=len(C);ck(len(set(s))==n)
 z=(sc[k-1]+sc[k])/2 if k<n else sc[-1]+1
 gap=min(abs(v-z) for v in s);ck(gap>0)
 slope=max(sum(abs(a) for a in v[:-1]) for v in f)
 rr=gap/(4*max(F(1),slope))
 if len(q)==1:vertices=[(q[0]-rr,),(q[0]+rr,)]
 else:vertices=[(q[0]+rr,q[1]),(q[0],q[1]+rr),(q[0]-rr,q[1]-rr)]
 for x in vertices:
  scores=evals(f,x);ck(frozenset(i for i,v in enumerate(scores) if v<z)==C)
 # At an interior base x the affine signs preserve throughout exact cell.
 ck(frozenset(i for i,v in enumerate(s) if v<z)==C)
 stats['literal_conflict_prisms']+=1
def witness_graph(f,dim):
 reps=line_reps(f) if dim==1 else plane_reps(f)
 p=make_perturb(f,reps);stats['original_order_faces']+=len(reps)
 extras=line_reps(p) if dim==1 else plane_reps(p)
 strict=[q for q in extras if len(set(evals(p,q)))==len(f)]
 stats['perturbed_order_faces']+=len(strict)
 allreps=reps+strict
 orders={}
 for q in allreps:orders.setdefault(order(p,q),q)
 n=len(f);levels=sorted(set([n]+[2**j for j in range(n.bit_length()) if 2**j<=n]))
 lists={}
 for o,q in orders.items():
  for k in levels:lists.setdefault(frozenset(o[:k]),q)
 out=[set() for i in f]
 for C,q in lists.items():
  tiny_prism(p,q,C)
  h=max(1,(len(C)+5)//6)
  ranges={frozenset([i for i in o if i in C][:h]) for o in orders}
  # These exact top-prefix halfspace traces suffice for the finite controls.
  # This is not an implementation of the efficient shallow-cutting primitive.
  net=None
  for c in range(1,len(C)+1):
   for cand in combinations(sorted(C),c):
    nc=set(cand)
    if all(nc&r for r in ranges):net=nc;break
   if net is not None:break
  ck(net is not None and net<=C)
  for r0 in ranges:ck(net&r0);stats['net_checks']+=1
  for i in C:out[i].update(net-{i})
  stats['conflict_lists']+=1
 # Check entire original arrangement including all tie faces and strict
 # perturbed cells. Symmetric exact top-k check on each original order.
 for q in reps:
  o=order(f,q);rank={i:r+1 for r,i in enumerate(o)}
  sym=[set(v) for v in out]
  for i,ns in enumerate(out):
   for j in ns:sym[j].add(i)
  for i in range(n):
   if rank[i]>1:ck(any(rank[j]<=rank[i]//2 for j in out[i]))
   # greedy walk all sources, bound by floor(log2 R).
   cur=i;hops=0
   while rank[cur]>1:
    ne=min(out[cur],key=lambda j:rank[j]);ck(rank[ne]<=rank[cur]//2);cur=ne;hops+=1
   ck(hops<=n.bit_length());ck(cur==o[0]);stats['navigation_checks']+=1
  seen={o[0]};heap=[(1,o[0])]
  for want in o:
   ck(bool(heap));rr,i=heapq.heappop(heap);ck(i==want and rr==rank[i]);stats['topk_pops']+=1
   for j in sym[i]:
    if j not in seen:seen.add(j);heapq.heappush(heap,(rank[j],j))
  # Actual uncertain scores independent rational perturbations, check rank window.
  s=evals(f,q);eta=F(1,17);delta=max(sum(abs(v-x)<=2*eta for v in s) for x in s)
  t=[x+eta*F(rng.randrange(-5,6),5) for x in s];rt={i:r+1 for r,i in enumerate(sorted(range(n),key=lambda i:(t[i],i)))}
  for i in range(n):
   ck(abs(rt[i]-rank[i])<=delta)
   if rank[i]>1:
    j=min(out[i],key=lambda j:rt[j])
    ck(rt[j]<=F(rt[i],2)+F(3*delta,2))
    if rt[i]>3*delta:ck(rt[j]<rt[i])
    stats['nearflat_steps']+=1
 return out,reps
for _ in range(48):
 n=rng.randint(4,12)
 f=[tuple(F(rng.randint(-4,4)) for j in range(2)) for i in range(n)]
 if _%3==0:f[-1]=f[0]
 if _%5==0:f=[(F(i%2),v[-1]) for i,v in enumerate(f)]
 witness_graph(f,1);stats['line_stocks']+=1
for case in range(18):
 n=rng.randint(4,8)
 f=[tuple(F(rng.randint(-3,3)) for j in range(3)) for i in range(n)]
 if case%3==0:f[-1]=f[0]
 if case%5==0:f=[(F(i%2),F(0),v[-1]) for i,v in enumerate(f)]
 witness_graph(f,2);stats['plane_stocks']+=1
for case in range(10):
 n=6;D=12
 data=[[F(rng.randrange(-4,5)) for j in range(D)] for i in range(n)]
 f=[(-2*p[0],-2*p[1],sum(z*z for z in p)) for p in data]
 out,reps=witness_graph(f,2);stats['plane_stocks']+=1
 for x in reps[:30]:
  q=list(x)+[F(0)]*(D-2);s=evals(f,x);eta=F(0)
  u=[F(0),F(0)]+[F(rng.randrange(-3,4),23) for j in range(D-2)]
  qq=[a+b for a,b in zip(q,u)]
  t=[]
  for i,p in enumerate(data):
   ck(sum((p[j]-q[j])**2 for j in range(D))-sum(z*z for z in q)==s[i])
   z=sum((p[j]-qq[j])**2 for j in range(D))-sum(v*v for v in qq);t.append(z)
   e=abs(2*sum(p[j]*u[j] for j in range(D)));ck(abs(z-s[i])==e);eta=max(eta,e)
   stats['ambient_lifts']+=1
  rank={i:r+1 for r,i in enumerate(order(f,x))};rt={i:r+1 for r,i in enumerate(sorted(range(n),key=lambda j:(t[j],j)))}
  delta=max(sum(abs(v-z)<=2*eta for v in s) for z in s)
  for i in range(n):
   ck(abs(rank[i]-rt[i])<=delta)
   if rank[i]>1:
    j=min(out[i],key=lambda j:rt[j]);ck(rt[j]<=F(rt[i],2)+F(3*delta,2));stats['nearflat_steps']+=1
for n in (32,64,128,256,512):
 for i in range(n//4):
  t=4;seen=set()
  while i+2*t<n:
   q=i+t;o=sorted(range(n),key=lambda j:((j-q)**2,j));ck(o.index(i)+1==2*t)
   top=set(o[:t]);ck(all(i+t//2<=j<=i+3*t//2 for j in top));ck(not seen&top)
   seen|=top;t*=4;stats['disjoint_lower_windows']+=1
print(json.dumps(dict(stats=stats,checks=checks),sort_keys=True))
