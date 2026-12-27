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
NODECAP=100000;TIMECAP=60;START=time.monotonic();nodes=0;units=0;certs=[]
def checkcap():
 if nodes>NODECAP or time.monotonic()-START>TIMECAP:raise RuntimeError('CAP')
def dfs(C,model):
 global nodes,units
 nodes+=1;checkcap();model=model.copy();uls=[]
 while True:
  emp=[g for c,g in C if not c]
  if emp:return None,['C',uls,min(emp)]
  unit=next(((c[0],g) for c,g in C if len(c)==1),None)
  if unit is None:break
  l,g=unit;i=abs(l);b=int(l>0);assert i not in model or model[i]==b
  model[i]=b;uls.append([l,g]);units+=1;C=assign(C,l)
 if not C:return model,None
 counts=collections.Counter(abs(l) for c,g in C for l in c);i=min(counts,key=lambda i:(-counts[i],i));assert i not in model
 b0=default[i];l=i if b0 else -i;proofs=[]
 for b in [b0,1-b0]:
  m=model.copy();m[i]=b
  m2,pr=dfs(assign(C,i if b else -i),m)
  if m2 is not None:return m2,None
  proofs.append(pr)
 return None,['B',uls,l,*proofs]
# Independent exact proof checker for each hypothetical count-zero group branch.
def check(C,p):
 tag,uls=p[:2];n=1
 for l,g in uls:
  assert ((l,),g) in C;C=assign(C,l)
 if tag=='C':assert ((),p[2]) in C;return n
 assert tag=='B' and len(p)==5
 l=p[2];assert any(l in c or -l in c for c,g in C)
 return n+check(assign(C,l),p[3])+check(assign(C,-l),p[4])
ans=None
try:
 for g in sorted(core0,key=lambda g:(len(groups[g]),g)):
  assert len(groups[g])==72 and len({i for i,b in keys[g] if i})==3
  force=sorted({i if b else -i for i,b in keys[g]});assert len(force)==3
  Cg=[((l,),g) for l in force]+active({g})
  n0=nodes;u0=units
  m,pr=dfs(Cg,{})
  if m is not None:
   m2=default.copy();m2.update(m);assert all(any(m2[abs(l)]==int(l>0) for l in c) for c,owner in Cg);ans=(g,m2,force,nodes-n0,units-u0)
   print('SAT sole zero group',g,'tested',len(certs)+1,'nodes',nodes,'units',units,flush=True);break
  nn=check(Cg,pr);assert nn==nodes-n0
  certs.append({'group':g,'forced_actual_false_units':force,'nodes':nn,'units':units-u0,'proof':pr})
  print('PREFIX UNSAT',g,nn,units-u0,'total',nodes,flush=True)
except RuntimeError as e:
 print('UNKNOWN',str(e),'complete',len(certs),'nodes',nodes,'units',units,flush=True)
 print('CERTS',json.dumps(certs,separators=(',',':')),flush=True);raise SystemExit
print('CERTS',json.dumps(certs,separators=(',',':')),flush=True)
if ans is None:
 assert len(certs)==len(core0)==32
 print('ALL UNSAT chart legal D>=144',len(certs),'nodes',nodes,'units',units,'certsha',sha(certs),flush=True);raise SystemExit
g,m,force,nn,uu=ans;x=small[:]
for v,(i,b) in mp.items():x[v]=m[i]^b
hist=collections.Counter(sum(x[v] for v in row) for row in R);fail=[r for r,row in enumerate(R) if sum(x[v] for v in row)!=1]
assert set(fail)==set(groups[g]) and hist=={0:72,1:40248} and sum(x)==13416
ids=[v for v in range(N) if x[v]]
out={'zero_group':g,'signature':keys[g],'forced_actual_false_units':force,'physical_failed_rows':sorted(groups[g]),'root_core':sorted(core0),'passed_unsat_branches':len(certs),'nodes_total':nodes,'units_total':units,'sat_nodes':nn,'sat_units':uu,'proof_bank_sha':sha(certs),'root_assignment':[[i,m[i]] for i in range(1,d+1)],'W':sum(x),'D':hist[0]+hist[2],'Q':hist[0]+hist[2]+hist[3],'hist':[hist[i] for i in range(4)],'selected_id_sha':sha(ids)}
print('RESULT',json.dumps(out,separators=(',',':')),flush=True)
print('FINALBITS',base64.b64encode(sum(1<<v for v in ids).to_bytes(N//8,'little')).decode(),flush=True)
