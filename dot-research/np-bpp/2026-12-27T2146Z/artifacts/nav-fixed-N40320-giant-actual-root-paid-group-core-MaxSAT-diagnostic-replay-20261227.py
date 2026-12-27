import sys,json,hashlib,collections,time,base64
def sha(a):return hashlib.sha256(json.dumps(a,separators=(',',':')).encode()).hexdigest()
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
R=json.loads(raw)['rows'];N=len(R);gh=json.load(open(sys.argv[2]))['giant'];ch=json.load(open(sys.argv[3]));proof=json.load(open(sys.argv[4]));rest=base64.b64decode(open(sys.argv[5]).read().strip())
assert N==40320 and len(rest)==N//8
S=int.from_bytes(rest,'little');small=[(S>>i)&1 for i in range(N)];assert sum(small)==9216
mp={v:(i,b) for v,i,b in gh['physical_giant_readouts']};Grows=gh['physical_giant_rows'];roots=gh['root_normals'];d=len(roots)
assert d==243 and len(mp)==11520 and len(Grows)==12672
assert all(ch['norm'][v]==roots[i-1] and ch['off'][v]==b and not small[v] for v,(i,b) in mp.items())
Group={};setG=set(Grows)
for r,row in enumerate(R):
 if r not in setG:
  assert not any(v in mp for v in row) and sum(small[v] for v in row)==1;continue
 a=[]
 for v in row:
  if v in mp:a.append(mp[v])
  else:assert int(ch['norm'][v],16)==0 and small[v]==ch['off'][v];a.append((0,small[v]))
 sig=tuple(sorted(a));Group.setdefault(sig,[]).append(r)
keys=sorted(Group);groups=[Group[k] for k in keys];assert len(keys)==131
C={}
for g,k in enumerate(keys):
 ids=sorted({i for i,b in k if i});j={x:i for i,x in enumerate(ids)}
 for z in range(1<<len(ids)):
  cnt=sum(b^((z>>j[i])&1) if i else b for i,b in k)
  if cnt==1:continue
  cl=tuple(-i if ((z>>j[i])&1) else i for i in ids);C.setdefault(cl,set()).add(g)
assert len(C)==640 and sorted(C,key=lambda c:(len(c),c))==[tuple(c) for c,r,z in gh['clauses_with_actual_provenance']]
act=sorted(set().union(*C.values()));assert len(act)==128 and all(len(groups[g])==72 for g in act)
# Default physical W minimizing each root independently, tie0.
W=collections.defaultdict(lambda:[0,0])
for v,(i,b) in mp.items():W[i][0]+=b;W[i][1]+=b^1
default={i:int(W[i][1]<W[i][0]) for i in range(1,d+1)}
def active(P):
 return [(c,min(gs-P)) for c,gs in sorted(C.items(),key=lambda z:(len(z[0]),z[0])) if gs-P]
def assign(C,l):
 return [(tuple(x for x in c if x!=-l),g) for c,g in C if l not in c]
# Existing independent exact root proof => actual owner core without solving again.
def verify(C,p):
 tag,uls=p[:2];core=set();nodes=1
 for l in uls:
  gs=[g for c,g in C if c==(l,)];assert gs;core.add(min(gs));C=assign(C,l)
 if tag=='C':
  gs=[g for c,g in C if not c];assert gs;core.add(min(gs));return core,nodes
 assert tag=='B' and len(p)==5
 l=p[2];assert any(l in c or -l in c for c,g in C)
 for t,pp in [(l,p[3]),(-l,p[4])]:
  s,n=verify(assign(C,t),pp);core|=s;nodes+=n
 return core,nodes
p=proof['proof'];assert sha(p)==proof['proof_hash'];core0,n0=verify(active(set()),p);assert n0==133
print('INPUT groups',len(groups),'paid groups',len(act),'weights',dict(collections.Counter(map(len,groups))),'root core',len(core0),flush=True)
NODECAP=100000;SOLVECAP=10000;TIMECAP=60;START=time.monotonic();nodes=0;units=0;solves=0;trace=[];cache={frozenset():(None,core0)}
def checkcap():
 if nodes>NODECAP or solves>SOLVECAP or time.monotonic()-START>TIMECAP:raise RuntimeError('CAP')
def dfs(C,model):
 global nodes,units
 nodes+=1;checkcap();model=model.copy();core=set()
 while True:
  emp=[g for c,g in C if not c]
  if emp:core.add(min(emp));return None,core
  unit=next(((c[0],g) for c,g in C if len(c)==1),None)
  if unit is None:break
  l,g=unit;i=abs(l);b=int(l>0);assert i not in model or model[i]==b
  model[i]=b;core.add(g);units+=1;C=assign(C,l)
 if not C:return model,set()
 counts=collections.Counter(abs(l) for c,g in C for l in c)
 i=min(counts,key=lambda i:(-counts[i],i))
 assert i not in model
 for b in [default[i],1-default[i]]:
  m=model.copy();m[i]=b
  m2,k=dfs(assign(C,i if b else -i),m)
  if m2 is not None:return m2,set()
  core|=k
 return None,core
def solve(P):
 global solves
 key=frozenset(P)
 if key in cache:return cache[key]
 solves+=1;checkcap();n0=nodes;u0=units
 m,core=dfs(active(P),{})
 if m is not None:
  m2=default.copy();m2.update(m);assert all(any(m2[abs(l)]==int(l>0) for l in c) for c,g in active(P));m=m2
 else:assert core and not core&P
 cache[key]=(m,core);trace.append({'paid':sorted(P),'sat':m is not None,'nodes':nodes-n0,'units':units-u0,'core':sorted(core)})
 return m,core
def visit(P,b,seen):
 key=frozenset(P)
 if key in seen:return None
 seen.add(key);m,core=solve(P)
 if m is not None:return P,m
 if len(P)==b:return None
 for g in sorted(core,key=lambda g:(len(groups[g]),g)):
  x=visit(P|{g},b,seen)
  if x is not None:return x
 return None
ans=None;completed=[]
try:
 for b in [1,2,3]:
  seen=set();ans=visit(set(),b,seen)
  if ans is not None:print('SAT budget',b,'visited',len(seen),'nodes',nodes,'solves',solves,flush=True);break
  completed.append([b,len(seen)]);print('COMPLETE no paid model at budget',b,'visited',len(seen),flush=True)
except RuntimeError as e:
 print('UNKNOWN',str(e),'solves',solves,'nodes',nodes,'units',units,'completed',completed,'trace_sha',sha(trace),flush=True)
 print('TRACE',json.dumps(trace,separators=(',',':')),flush=True);raise SystemExit
if ans is None:
 print('COMPLETE no model through group cap3; scoped chart only','solves',solves,'nodes',nodes,'units',units,'trace_sha',sha(trace),flush=True)
 print('TRACE',json.dumps(trace,separators=(',',':')),flush=True);raise SystemExit
P,m=ans;x=small[:]
for v,(i,b) in mp.items():x[v]=m[i]^b
adj=[[] for _ in range(N)]
counts=[]
for r,row in enumerate(R):
 counts.append(sum(x[v] for v in row))
 for v in row:adj[v].append(r)
assert all(len(g)==3 for g in adj)
fail=[r for r,z in enumerate(counts) if z!=1];paidrows=set().union(*(set(groups[g]) for g in P));assert set(fail)<=paidrows
def stats(x):
 h=collections.Counter(sum(x[v] for v in row) for row in R)
 return {'W':sum(x),'D':h[0]+h[2],'Q':h[0]+h[2]+h[3],'L1':h[0]+h[2]+2*h[3],'hist':[h[i] for i in range(4)]}
pre=stats(x);pre_ids=[v for v in range(N) if x[v]];removed=[]
def isD(k):return int(k in (0,2))
def isQ(k):return int(k!=1)
while sum(x)>N//3:
 def key(v):return(sum(isD(counts[r]-1)-isD(counts[r]) for r in adj[v]),sum(isQ(counts[r]-1)-isQ(counts[r]) for r in adj[v]),v)
 _,_,v=min(key(v) for v in mp if x[v]);removed.append(v);x[v]=0
 for r in adj[v]:counts[r]-=1
assert all(counts[r]==sum(x[v] for v in row) for r,row in enumerate(R));fin=stats(x);assert fin['W']<=N//3
fin_ids=[v for v in range(N) if x[v]]
out={'complete_smaller_budgets':completed,'paid_group_ids':sorted(P),'paid_actual_rows':sorted(paidrows),'paid_group_signatures':[keys[g] for g in sorted(P)],'paid_group_rowweights':[len(groups[g]) for g in sorted(P)],'root_core_size':len(core0),'root_core':sorted(core0),'solves':solves,'nodes':nodes,'units':units,'trace_sha':sha(trace),'groups_sha':sha([(keys[g],groups[g]) for g in range(len(groups))]),'root_assignment':[[i,m[i]] for i in range(1,d+1)],'pre':pre,'pre_fail_rows':fail,'pre_selected_sha':sha(pre_ids),'removed':removed,'final':fin,'final_fail_rows':[r for r,z in enumerate(counts) if z!=1],'final_selected_sha':sha(fin_ids)}
print('RESULT',json.dumps(out,separators=(',',':')),flush=True)
print('TRACE',json.dumps(trace,separators=(',',':')),flush=True)
print('PREBITS',base64.b64encode(sum(1<<v for v in pre_ids).to_bytes(N//8,'little')).decode(),flush=True)
print('FINALBITS',base64.b64encode(sum(1<<v for v in fin_ids).to_bytes(N//8,'little')).decode(),flush=True)
