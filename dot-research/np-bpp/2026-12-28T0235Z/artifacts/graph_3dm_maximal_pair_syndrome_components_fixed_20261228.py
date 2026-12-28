import itertools,json,sys
from collections import Counter,defaultdict
source=sys.argv[1] if len(sys.argv)>1 else 'graph_keep_release_fixed_20261228_result.json';stocks=json.load(open(source))['details'];stats=Counter();details=[]
class Basis:
 def __init__(self):self.b={}
 def red(self,v):
  p=0
  for k,(x,q) in sorted(self.b.items(),reverse=True):
   if v>>k&1:v^=x;p^=q
  return v,p
 def add(self,v,p):
  u,q=self.red(v)
  if u:self.b[u.bit_length()-1]=(u,p^q);return True
  return False
 def rank(self):return len(self.b)
def dp(items,target):
 # list (signature,cost,actual option index)
 s={0:(0,())}
 for v,c,i in items:
  nex=dict(s)
  for q,(cost,choice) in s.items():
   x=q^v;w=(cost+c,choice+(i,))
   if x not in nex or w<nex[x]:nex[x]=w
  s=nex
 return s.get(target)
for stock in stocks:
 rows=stock['rows'];n=stock['m'];N=3*n;rb=[tuple(r for r,R in enumerate(rows) if t in R) for t in range(N)];col=[sum(1<<r for r in R[:2]) for R in rb];target=(1<<(2*n))-1
 rawB=Basis()
 for i,R in enumerate(rows):rawB.add(sum(1<<t for t in R),0)
 d=N-rawB.rank();options=[[None]+list(itertools.combinations(R,2)) for R in rows[2*n:]]
 best=None;f=-1
 for chosen in itertools.product(*options):
  F=Basis();ct=0;ok=True
  for p in chosen:
   if p is None:continue
   a,b=p
   if not F.add(col[a]^col[b],0):ok=False;break
   ct+=1
  if ok and ct>f:f=ct;best=chosen
 base=0;free=[];paid=[];F=Basis()
 for R,p in zip(rows[2*n:],best):
  if p is None:b=min(R);base^=1<<b;continue
  a,b=p;t=next(t for t in R if t not in p);base^=1<<a;free.append((col[a]^col[b],(1<<a)^(1<<b)));paid.append((col[a]^col[t],(1<<a)^(1<<t)))
 for j,(v,w) in enumerate(free):assert F.add(v,1<<j)
 omitted=0
 for R,p in zip(rows[2*n:],best):
  if p is None:
   omitted+=1;assert all(F.red(col[a]^col[b])[0]==0 for a,b in itertools.combinations(R,2))
 rhs=target
 for t in range(N):
  if base>>t&1:rhs^=col[t]
 s=F.red(rhs)[0];Q=[F.red(v)[0] for v,w in paid];B=Basis()
 for i,v in enumerate(Q):B.add(v,1<<i)
 assert B.rank()==2*n-d-f and f-B.rank()==d-2*(n-f)
 stats['stocks']+=1;stats['max_f']=max(stats['max_f'],f);stats['full_banks']+=f==n;stats['omitted_total']+=omitted;stats['max_d']=max(stats['max_d'],d)
 info=dict(m=n,trial=stock['trial'],rank_raw=rawB.rank(),d=d,f=f,paidrank=B.rank(),modes={})
 for err in (False,True):
  raw=[(v,6 if err else 1,i) for i,v in enumerate(Q)]
  if err:raw += [(F.red(1<<r)[0],1,f+r) for r in range(2*n)]
  bestfull=dp(raw,s);group={}
  for v,c,i in raw:
   if v and (v not in group or (c,i)<group[v]):group[v]=(c,i)
  compact=[(v,c,i) for v,(c,i) in sorted(group.items())];M=len(compact);B=Basis();selected=[]
  for j,(v,c,i) in enumerate(compact):
   if B.add(v,1<<j):selected.append(j)
  rr,rep=B.red(s); assert bool(rr)==(bestfull is None)
  if rr:stats['quotient_unreachable']+=1;continue
  parent=list(range(M))
  def find(a):
   while parent[a]!=a:parent[a]=parent[parent[a]];a=parent[a]
   return a
  def union(a,b):parent[find(a)]=find(b)
  for j,(v,c,i) in enumerate(compact):
   rr,p=B.red(v);assert rr==0
   for b in selected:
    if p>>b&1:union(j,b)
  comps=defaultdict(list)
  for j in range(M):comps[find(j)].append(j)
  paididx=[];cost=0;maxr=0;maxnull=0;act=0
  for inds in comps.values():
   t=0;R=0
   for b in selected:
    if b in inds:
     R+=1
     if rep>>b&1:t^=compact[b][0]
   if not t:continue
   act+=1;maxr=max(maxr,R);maxnull=max(maxnull,len(inds)-R)
   val=dp([compact[j] for j in inds],t);assert val is not None
   cost+=val[0];paididx.extend(val[1])
  assert cost==bestfull[0]
  x=0;e=0;pct=0
  for i in paididx:
   if i<f:x^=paid[i][1];pct+=1
   else:e^=1<<(i-f)
  rr=rhs^e
  for t in range(N):
   if x>>t&1:rr^=col[t]
  r0,use=F.red(rr);assert r0==0
  word=base^x
  for j,(v,w) in enumerate(free):
   if use>>j&1:word^=w
  cnt=[sum((word>>t)&1 for t in R) for R in rows];z=sum(q==3 for q in cnt[2*n:]);assert z<=pct and word.bit_count()==n+2*z and sum(q%2==0 for q in cnt)==e.bit_count()
  for _ in range(2*z):word^=word&-word
  cnt=[sum((word>>t)&1 for t in R) for R in rows];D=sum(q%2==0 for q in cnt);assert word.bit_count()==n and D<=e.bit_count()+6*z
  key='error' if err else 'pure';stats[key+'_max_active_rank']=max(stats[key+'_max_active_rank'],maxr);stats[key+'_max_active_nullity']=max(stats[key+'_max_active_nullity'],maxnull);stats[key+'_max_components']=max(stats[key+'_max_components'],act);stats[key+'_max_cost']=max(stats[key+'_max_cost'],cost);stats[key+'_max_D']=max(stats[key+'_max_D'],D);stats[key+'_z_sum']+=z
  info['modes'][key]=dict(columns=len(raw),compact=len(compact),active=act,maxrank=maxr,maxnull=maxnull,cost=cost,D=D,z=z)
 details.append(info)
print(json.dumps(dict(stats=dict(stats),details=details),sort_keys=True,separators=(',',':')))
