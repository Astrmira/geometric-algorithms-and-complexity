import json,struct,sys,hashlib,collections,itertools,time
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='4ae62e8f2bd788be4d8485967abdd5bd16a1f826376d510137a0188631a83502';R=json.loads(raw)['rows'];N=len(R);alias=json.load(open(sys.argv[2]));bb=open(sys.argv[3],'rb').read();k,w=struct.unpack_from('<II',bb);B=8*w;D0=[int.from_bytes(bb[8+i*B:8+(i+1)*B],'little') for i in range(k)];a0=[D0[i] if i>=0 else 0 for i,z in alias['read']];s0=[z for i,z in alias['read']]
def rank(vs):
 b={}
 for v in vs:
  while v:
   j=v.bit_length()-1
   if j in b:v^=b[j]
   else:b[j]=v;break
 return len(b)
assert rank(set(a0))==449
records=[]
for pf in sys.argv[4:-1]:
 start=time.monotonic();pins={int(x['normal'],16).bit_length()-1:(int(x['normal'],16),x['required']) for x in json.load(open(pf))['pins']};aa=[];ss=[]
 for v,z in zip(a0,s0):
  for j,(w,t) in sorted(pins.items(),reverse=True):
   if v>>j&1:v^=w;z^=t
  aa.append(v);ss.append(z)
 assert all(aa[i]^aa[j]^aa[k]==0 and ss[i]^ss[j]^ss[k]==1 for i,j,k in R)
 norms=sorted(set(aa)-{0});ix={v:i for i,v in enumerate(norms)};n=len(norms);planes={tuple(sorted(aa[i] for i in r)) for r in R if all(aa[i] for i in r)};prank=rank(sum(1<<ix[v] for v in p) for p in planes);rd=rank(norms);assert rd+prank==n
 # Full actual local Boolean factors: ordinary exact-one, merged by literal normal scope.
 fs={};owners=collections.Counter()
 for row in R:
  scope=tuple(sorted({ix[aa[i]] for i in row if aa[i]}));allow=set()
  for m in range(1<<len(scope)):
   v={j:m>>k&1 for k,j in enumerate(scope)};count=sum((v[ix[aa[i]]] if aa[i] else 0)^ss[i] for i in row)
   if count==1:allow.add(m)
  fs[scope]=fs[scope]&allow if scope in fs else allow;owners[scope]+=1
 if any(not x for x in fs.values()):raise Error('actual local contradiction')
 # Exact variable elimination via bounded-size factor tables, always choose smallest induced neighbor scope.
 vars=set(range(n));history=[];maxw=0;step=0;status='solved';hist=collections.Counter(len(s) for s in fs)
 while vars:
  inc=collections.defaultdict(list)
  for s in fs:
   for i in s:inc[i].append(s)
  v=min(vars,key=lambda v:(len(set(j for s in inc[v] for j in s)-{v}),len(inc[v]),v));touch=inc[v];nb=tuple(sorted(set(j for s in touch for j in s)-{v}));maxw=max(maxw,len(nb))
  if len(nb)>16:status='width_cap';break
  allow=set();wit={};pos={j:k for k,j in enumerate(nb)}
  for m in range(1<<len(nb)):
   for z in (0,1):
    good=True
    for s in touch:
     code=sum((z if j==v else (m>>pos[j]&1))<<k for k,j in enumerate(s))
     if code not in fs[s]:good=False;break
    if good:allow.add(m);wit[m]=z;break
  if not allow:status='infeasible';break
  for s in touch:del fs[s]
  if nb:fs[nb]=fs[nb]&allow if nb in fs else allow
  elif not allow:status='infeasible';break
  history.append((v,nb,wit));vars.remove(v);step+=1
 out={'pins':len(pins),'phase_rank':rd,'labels':n,'row_plane_rel_rank':prank,'initial_factor_scope_hist':dict(hist),'steps':step,'max_neighbor_scope':maxw,'status':status,'seconds':time.monotonic()-start}
 if status=='solved':
  y={}
  for v,nb,wit in reversed(history):m=sum(y[j]<<k for k,j in enumerate(nb));assert m in wit;y[v]=wit[m]
  x=[(y[ix[v]] if v else 0)^z for v,z in zip(aa,ss)];bad=sum(sum(x[i] for i in r)!=1 for r in R);assert bad==0 and sum(x)==N//3
  # all dependencies span actual row planes; alternatively independently verify assignment extends to full reduced phase.
  pp={}
  for v in norms:
   z=y[ix[v]];w=v
   while w:
    j=w.bit_length()-1
    if j in pp:q,t=pp[j];w^=q;z^=t
    else:pp[j]=(w,z);break
   assert w or z==0
  assert len(pp)==rd;out.update({'raw_W':sum(x),'raw_D':bad,'word_sha256':hashlib.sha256(bytes(x)).hexdigest(),'generated_word':x,'labels_values':[[hex(v),y[ix[v]]] for v in norms]})
 records.append(out);print(json.dumps({k:v for k,v in out.items() if k not in ('generated_word','labels_values')}),flush=True);open(sys.argv[-1],'w').write(json.dumps({'scope':'actual raw YES chart after certified necessary pins; exact local factor elimination from original row tables, width cap16, actual original row and phase verification; no prior target read','raw_sha256':hashlib.sha256(raw).hexdigest(),'records':records},indent=2)+'\n')
