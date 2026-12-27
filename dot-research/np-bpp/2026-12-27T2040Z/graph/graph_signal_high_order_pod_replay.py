#!/usr/bin/env python3
"""Fixed actual pod full-port table checks and round-robin balanced-five witness."""
import itertools,json,hashlib
class F:
 def __init__(self):self.word=[];self.rows=[]
 def var(self,b=0):self.word.append(int(b));return len(self.word)-1
 def row(self,*lits):
  assert len(lits)==3 and len({v for v,a in lits})==3;self.rows.append(tuple(lits));return len(self.rows)-1
 def false(self,r):return not any(self.word[v]==a for v,a in self.rows[r])
def pod_false(ell,typ,ports,x):
 # typ0 negative guard, active for s=1; typ1 positive guard active for s=0
 return sum(ports[2*i+k]!=(typ) and x[i]!=1-k and x[(i+1)%ell]!=1-k for i in range(ell) for k in (0,1))
def exact_table(ell):
 K=2*ell;n=0
 for t in (0,1):
  for bits in itertools.product((0,1),repeat=K):
   opt=min(pod_false(ell,t,bits,x) for x in itertools.product((0,1),repeat=ell))
   assert opt==int(all(b!=t for b in bits));n+=1
 return n
def build(r,ell,mixed=True):
 f=F();s=f.var();K=2*ell;pods=[];over={}
 bits=[0]+[1]*(K-1) if mixed else [0]*K
 for j in range(r):
  typ=int(mixed and j%2==1)
  xbits=next(x for x in itertools.product((0,1),repeat=ell) if pod_false(ell,typ,bits,x)==0)
  xs=[f.var(x) for x in xbits]
  rr=[]
  for i in range(ell):
   for k in (0,1):
    q=f.row((s,typ),(xs[i],1-k),(xs[(i+1)%ell],1-k));rr.append(q);over[q,s]=bits[2*i+k]
  pods.append(rr)
 order=[pods[j][k] for k in range(K) for j in range(r)]
 assert all(any(over.get((q,v),f.word[v])==b for v,b in f.rows[q]) for q in order)
 return f,s,over,order,pods
def verify_graph(r,K):
 n=r*K;adj=[set() for _ in range(n)]
 def edge(a,b):adj[a].add(b);adj[b].add(a)
 for k in range(K):
  for j in range(r-1):edge(k*r+j,k*r+j+1)
  if k+1<K:edge(k*r+r-1,(k+1)*r)
 for j in range(r):
  for a,b in itertools.combinations([k*r+j for k in range(K)],2):edge(a,b)
 assert all(i%r!=(i+1)%r for i in range(n-1)) # consecutive round-major alias positions in different pods
 # Check disjoint cross-column equality edges, enough for connectivity proof.
 for j in range(r-1):assert len({z for k in range(K) for z in (k*r+j,k*r+j+1)})==2*K
 checked=0
 if n<=18:
  for k in range(K):
   for D in itertools.combinations(range(n),k):
    removed=set(D);root=next(i for i in range(n) if i not in removed);seen={root};stack=[root]
    while stack:
     v=stack.pop()
     for w in adj[v]-seen-removed:seen.add(w);stack.append(w)
    assert len(seen)==n-len(D);checked+=1
 return checked
def complete(f,s,over,order):
 g=F();copies={};chains=[[] for _ in f.word]
 for q,row in enumerate(f.rows):
  out=[]
  for v,b in row:
   c=g.var(over.get((q,v),f.word[v]));chains[v].append(c);copies[q,v]=c;out.append((c,b))
  g.row(*out)
 chains[s]=[copies[q,s] for q in order]
 alias_changes=sum(g.word[u]!=g.word[v] for u,v in zip(chains[s],chains[s][1:]))
 def force():
  q,a,b,c=[g.var() for _ in range(4)]
  g.row((q,0),(a,1),(b,1));g.row((q,0),(a,0),(b,0));g.row((q,0),(a,1),(b,0));g.row((a,0),(b,1),(c,1));g.row((a,0),(b,1),(c,0));return q
 for ch in chains:
  for u,v in zip(ch,ch[1:]):
   p,q=force(),force();g.row((u,0),(v,1),(p,1));g.row((u,1),(v,0),(q,1))
 cnt=[[0,0] for _ in g.word]
 for row in g.rows:
  for v,b in row:cnt[v][b]+=1
 deficit=[]
 for v,(neg,pos) in enumerate(cnt):
  N,P=next((N,P) for N,P in ((2,3),(3,2)) if neg<=N and pos<=P)
  deficit +=[(v,0)]*(N-neg)+[(v,1)]*(P-pos)
 while len(deficit)%3:
  q=g.var();deficit +=[(q,0)]*2+[(q,1)]*3
 fresh=[]
 for lit in deficit:
  a,b=g.var(),g.var();fresh.extend((a,b));g.row(lit,(a,0),(b,0))
 for i in range(0,len(fresh),3):
  a,b,c=fresh[i:i+3]
  for S in ({a,b},{b,c},{a},{c}):g.row(*[(z,int(z in S)) for z in (a,b,c)])
 assert len({tuple(sorted(r)) for r in g.rows})==len(g.rows)
 cnt=[[0,0] for _ in g.word];adj=[set() for _ in g.word]
 for row in g.rows:
  for v,b in row:cnt[v][b]+=1;adj[v].update(u for u,a in row)
 assert all(sorted(c)==[2,3] for c in cnt)
 seen={0};q=[0]
 while q:
  for v in adj[q.pop()]-seen:seen.add(v);q.append(v)
 assert len(seen)==len(g.word)
 D=sum(g.false(i) for i in range(len(g.rows)));assert D==alias_changes
 return dict(n=len(g.word),m=len(g.rows),defect=D,alias_changes=alias_changes,proper_distinct_balanced_connected=True,
    raw_sha256=hashlib.sha256(json.dumps(g.rows,separators=(',',':')).encode()).hexdigest())
results=[]
for r,ell in ((3,3),(4,5)):
 tab=exact_table(ell);checks=verify_graph(r,2*ell)
 for mixed in (True,False):
  f,s,ov,order,p=build(r,ell,mixed)
  z=complete(f,s,ov,order);assert z['defect']==int(mixed)
  z.update(r=r,ell=ell,K=2*ell,full_port_profiles=tab,connectivity_deletion_checks=checks,mixed=mixed,source_n=len(f.word),source_m=len(f.rows))
  results.append(z)
print(json.dumps(results,indent=2,sort_keys=True))
