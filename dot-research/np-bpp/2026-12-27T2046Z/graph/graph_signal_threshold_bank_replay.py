#!/usr/bin/env python3
"""Actual high-order crossed-signal clone chart, one-switch threshold 2SAT, true balanced-five backfill."""
import itertools,collections,json,hashlib
B2=list(itertools.product((0,1),repeat=2))
class F:
 def __init__(self):self.word=[];self.rows=[]
 def var(self,b=0):self.word.append(int(b));return len(self.word)-1
 def row(self,*lits):
  assert len(lits)==3 and len({v for v,b in lits})==3;self.rows.append(tuple(lits));return len(self.rows)-1
 def false(self,r,ov={}):return not any(ov.get((r,v),self.word[v])==b for v,b in self.rows[r])
def source(t,mixed,r=2,ell=3):
 f=F();signals=[f.var() for _ in range(t)];K=2*ell;pods=[];clauses=[];eqs=[]
 for j,s in enumerate(signals):
  pp=[]
  for k in range(r):
   typ=int(mixed and k%2==1);xs=[f.var() for _ in range(ell)];rr=[]
   for i in range(ell):
    for l in (0,1):rr.append(f.row((s,typ),(xs[i],1-l),(xs[(i+1)%ell],1-l)))
   clauses.append([(j,q,typ) for q in rr]);pp.append((typ,xs,rr))
  pods.append(pp)
 for j in range(t-1):
  u,v=signals[j:j+2];g,h=f.var(),f.var()
  rr=[f.row((u,0),(v,1),(g,1)),f.row((u,0),(v,1),(g,0)),
      f.row((u,1),(v,0),(h,1)),f.row((u,1),(v,0),(h,0))]
  clauses.append([(j,q,0) for q in rr[:2]]+[(j+1,q,1) for q in rr[:2]])
  clauses.append([(j,q,1) for q in rr[2:]]+[(j+1,q,0) for q in rr[2:]])
  eqs.append((j,j+1,g,h,rr))
 orders=[]
 for j,s in enumerate(signals):
  order=[]
  for k in range(K):
   order += [item[2][k] for item in pods[j]]
   if 1<=k<=4:
    for a,b,g,h,rr in eqs:
     if j in (a,b):order.append(rr[k-1])
  assert len(set(order))==len(order)
  orders.append(order)
 assert len(f.word)==t*(r*ell+3)-2 and len(f.rows)==t*(r*K+4)-4
 return f,signals,pods,eqs,orders,clauses
def threshold(orders,clauses):
 offsets=[0]
 for o in orders:offsets.append(offsets[-1]+len(o))
 idx=[{q:k+1 for k,q in enumerate(o)} for o in orders]
 cnf=[]
 for j,o in enumerate(orders):
  for k in range(1,len(o)):cnf.append([(offsets[j]+k,0),(offsets[j]+k-1,1)])
 for C in clauses:
  groups=collections.defaultdict(list)
  for j,q,b in C:groups[j,b].append(idx[j][q])
  row=[(offsets[j]+(min(P) if b==0 else max(P))-1,int(b==0)) for (j,b),P in groups.items()]
  assert 1<=len(row)<=2;cnf.append(row)
 N=offsets[-1];adj=[[] for _ in range(2*N)];rev=[[] for _ in adj]
 for row in cnf:
  a,b=[2*v+s for v,s in (row if len(row)==2 else row+row)]
  for u,v in ((a^1,b),(b^1,a)):adj[u].append(v);rev[v].append(u)
 seen=set();finish=[]
 def dfs(u):
  seen.add(u)
  for v in adj[u]:
   if v not in seen:dfs(v)
  finish.append(u)
 for u in range(2*N):
  if u not in seen:dfs(u)
 comp=[-1]*len(adj);j=0
 for u in reversed(finish):
  if comp[u]!=-1:continue
  comp[u]=j;stack=[u]
  while stack:
   a=stack.pop()
   for b in rev[a]:
    if comp[b]==-1:comp[b]=j;stack.append(b)
  j+=1
 assert all(comp[2*v]!=comp[2*v+1] for v in range(N))
 x=[int(comp[2*v+1]>comp[2*v]) for v in range(N)]
 if all(any(1==b for v,b in row) for row in cnf):x=[1]*N # uniform original all0 if feasible
 assert all(any(x[v]==b for v,b in row) for row in cnf)
 cuts=[sum(x[offsets[j]:offsets[j+1]]) for j in range(len(orders))]
 assert all(x[offsets[j]:offsets[j+1]]==[1]*cuts[j]+[0]*(len(o)-cuts[j]) for j,o in enumerate(orders))
 return cuts,len(cnf)
def backfill(f,sig,pods,eqs,orders,cuts):
 ov={(q,sig[j]):int(k>=cuts[j]) for j,o in enumerate(orders) for k,q in enumerate(o)}
 for j,pp in enumerate(pods):
  for typ,xs,rr in pp:
   for x in itertools.product((0,1),repeat=len(xs)):
    for v,b in zip(xs,x):f.word[v]=b
    if all(not f.false(q,ov) for q in rr):break
   else:raise AssertionError('pod witness')
 for a,b,g,h,rr in eqs:
  for gg,hh in B2:
   f.word[g]=gg;f.word[h]=hh
   if all(not f.false(q,ov) for q in rr):break
  else:raise AssertionError('eq witness')
 assert all(not f.false(q,ov) for q in range(len(f.rows)))
 return ov
def complete(f,sig,pods,orders,ov):
 g=F();copies={};chains=[[] for _ in f.word];sem=[]
 for q,row in enumerate(f.rows):
  out=[]
  for v,b in row:
   c=g.var(ov.get((q,v),f.word[v]));chains[v].append(c);copies[q,v]=c;out.append((c,b))
  sem.append(g.row(*out))
 for v,o in zip(sig,orders):chains[v]=[copies[q,v] for q in o]
 changes=[sum(g.word[u]!=g.word[v] for u,v in zip(chains[s],chains[s][1:])) for s in sig]
 def force():
  q,a,b,c=[g.var() for _ in range(4)]
  g.row((q,0),(a,1),(b,1));g.row((q,0),(a,0),(b,0));g.row((q,0),(a,1),(b,0));g.row((a,0),(b,1),(c,1));g.row((a,0),(b,1),(c,0));return q
 own=[]
 for ch in chains:
  R=set()
  for u,v in zip(ch,ch[1:]):
   start=len(g.rows);p,q=force(),force();g.row((u,0),(v,1),(p,1));g.row((u,1),(v,0),(q,1));R.update(range(start,len(g.rows)))
  own.append(R)
 supports=[]
 for s,pp in zip(sig,pods):
  if len({p[0] for p in pp})==2:
   a=next(p for p in pp if p[0]==0);b=next(p for p in pp if p[0]==1)
   supports.append({sem[q] for q in a[2]+b[2]}|set().union(*(own[v] for v in [s]+a[1]+b[1])))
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
  for S in ({a,b},{b,c},{a},{c}):
   # sets are {a,b},{b,c},{a},{c}
   g.row(*[(q,int(q in S)) for q in (a,b,c)])
 assert len(set(tuple(sorted(row)) for row in g.rows))==len(g.rows)
 cnt=[[0,0] for _ in g.word];adj=[set() for _ in g.word]
 for row in g.rows:
  for v,b in row:cnt[v][b]+=1;adj[v].update(u for u,a in row)
 assert all(sorted(c)==[2,3] for c in cnt)
 seen={0};stack=[0]
 while stack:
  for v in adj[stack.pop()]-seen:seen.add(v);stack.append(v)
 assert len(seen)==len(g.word)
 D=sum(g.false(q) for q in range(len(g.rows)));assert D==sum(changes)
 return dict(n=len(g.word),m=len(g.rows),defect=D,signal_alias_disagreements=changes,
   support_sizes=[len(S) for S in supports],support_defects=[sum(g.false(q) for q in S) for S in supports],
   raw_sha256=hashlib.sha256(json.dumps(g.rows,separators=(',',':')).encode()).hexdigest(),proper_distinct_balanced_connected=True,supports_disjoint=True)
results=[]
for t in (2,3):
 for mixed in (True,False):
  f,s,p,e,o,C=source(t,mixed);cuts,nclauses=threshold(o,C);ov=backfill(f,s,p,e,o,cuts)
  z=complete(f,s,p,o,ov);assert z['defect']==(t if mixed else 0)
  assert all(d==1 for d in z['support_defects'])
  z.update(t=t,mixed=mixed,source_n=len(f.word),source_m=len(f.rows),cuts=cuts,path_lengths=list(map(len,o)),threshold_clauses=nclauses)
  results.append(z)
print(json.dumps(results,indent=2,sort_keys=True))
