#!/usr/bin/env python3
"""Fixed single-path high-order frontier DP and actual exact balanced-five source backfill."""
import itertools,json,hashlib
class F:
 def __init__(self):self.word=[];self.rows=[]
 def var(self,b=0):self.word.append(int(b));return len(self.word)-1
 def row(self,*lits):
  assert len(lits)==3 and len({v for v,a in lits})==3;self.rows.append(tuple(lits));return len(self.rows)-1
 def false(self,q,ov={}):return not any(ov.get((q,v),self.word[v])==a for v,a in self.rows[q])
def source(L,ell):
 f=F();s=f.var();K=2*ell;pods=[];order=[];blocks=[]
 for b in range(L):
  pp=[];start=len(f.rows)
  for typ in (0,1):
   xs=[f.var() for _ in range(ell)];rr=[]
   for i in range(ell):
    for k in (0,1):rr.append(f.row((s,typ),(xs[i],1-k),(xs[(i+1)%ell],1-k)))
   pp.append((typ,xs,rr));pods.append(pp[-1])
  path=[pp[j][2][k] for k in range(K) for j in (0,1)]
  order.extend(path);blocks.append((set(range(start,len(f.rows))),set(pp[0][1]+pp[1][1]),path))
 return f,s,pods,order,blocks
def frontier(pods,order):
 who={q:(i,typ) for i,(typ,x,rr) in enumerate(pods) for q in rr}
 last={i:max(k for k,q in enumerate(order) if who[q][0]==i) for i in range(len(pods))}
 first={i:min(k for k,q in enumerate(order) if who[q][0]==i) for i in range(len(pods))}
 D={(None,()):(0,0,())};maxopen=0;maxstates=1
 for k,q in enumerate(order):
  prev=[i for i in last if first[i]<k<=last[i]]
  nxt=[i for i in last if first[i]<=k<last[i]]
  i,typ=who[q];R={}
  for (p,flags),(cost,semantic,bits) in D.items():
   for b in (0,1):
    S=dict(zip(prev,flags));S[i]=S.get(i,False) or b==typ
    extra=int(last[i]==k and not S[i])
    key=(b,tuple(S[j] for j in nxt))
    v=cost+int(p is not None and p!=b)+extra,semantic+extra,bits+(b,)
    if key not in R or v<R[key]:R[key]=v
  D=R;maxopen=max(maxopen,len(nxt));maxstates=max(maxstates,len(D))
 return min(D.values()),maxopen,maxstates
def backfill(f,s,pods,order,bits):
 ov={(q,s):b for q,b in zip(order,bits)}
 for typ,xs,rr in pods:
  best=None
  for xx in itertools.product((0,1),repeat=len(xs)):
   for v,b in zip(xs,xx):f.word[v]=b
   z=sum(f.false(q,ov) for q in rr)
   if best is None or (z,xx)<best:best=z,xx
  for v,b in zip(xs,best[1]):f.word[v]=b
 return ov
def complete(f,s,ov,order,blocks):
 g=F();chains=[[] for _ in f.word];copies={};sem=[]
 for q,row in enumerate(f.rows):
  out=[]
  for v,b in row:
   c=g.var(ov.get((q,v),f.word[v]));chains[v].append(c);copies[q,v]=c;out.append((c,b))
  sem.append(g.row(*out))
 chains[s]=[copies[q,s] for q in order]
 def force():
  q,a,b,c=[g.var() for _ in range(4)]
  for R in (((q,0),(a,1),(b,1)),((q,0),(a,0),(b,0)),((q,0),(a,1),(b,0)),((a,0),(b,1),(c,1)),((a,0),(b,1),(c,0))):g.row(*R)
  return q
 own=[];links={}
 for ch in chains:
  R=set()
  for u,v in zip(ch,ch[1:]):
   start=len(g.rows);p,q=force(),force();g.row((u,0),(v,1),(p,1));g.row((u,1),(v,0),(q,1))
   links[u,v]=set(range(start,len(g.rows)));R|=links[u,v]
  own.append(R)
 supports=[]
 for rr,priv,path in blocks:
  S={sem[q] for q in rr}|set().union(*(own[v] for v in priv))
  for u,v in zip(path,path[1:]):S|=links[copies[u,s],copies[v,s]]
  supports.append(S)
 assert sum(map(len,supports))==len(set().union(*supports))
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
  for S in ({a,b},{b,c},{a},{c}):g.row(*[(v,int(v in S)) for v in (a,b,c)])
 assert len({tuple(sorted(r)) for r in g.rows})==len(g.rows)
 cnt=[[0,0] for _ in g.word];adj=[set() for _ in g.word]
 for row in g.rows:
  for v,b in row:cnt[v][b]+=1;adj[v].update(u for u,a in row)
 assert all(sorted(c)==[2,3] for c in cnt)
 seen={0};q=[0]
 while q:
  for v in adj[q.pop()]-seen:seen.add(v);q.append(v)
 assert len(seen)==len(g.word)
 return dict(n=len(g.word),m=len(g.rows),defect=sum(g.false(q) for q in range(len(g.rows))),support_defects=[sum(g.false(q) for q in S) for S in supports],
       support_sizes=list(map(len,supports)),supports_disjoint=True,proper_distinct_balanced_connected=True,raw_sha256=hashlib.sha256(json.dumps(g.rows,separators=(',',':')).encode()).hexdigest())
results=[]
for L,ell in ((2,5),(3,3)):
 f,s,p,o,B=source(L,ell);(opt,semantic,bits),w,S=frontier(p,o);assert opt==L and semantic==0
 ov=backfill(f,s,p,o,bits);assert all(not f.false(q,ov) for q in range(len(f.rows)))
 z=complete(f,s,ov,o,B);assert z['defect']==opt and all(d==1 for d in z['support_defects'])
 z.update(L=L,K=2*ell,frontier_open_factors=w,max_DP_states=S,DP_exact=opt,semantic_false=semantic,one_path=True,source_n=len(f.word),source_m=len(f.rows))
 results.append(z)
print(json.dumps(results,indent=2,sort_keys=True))
