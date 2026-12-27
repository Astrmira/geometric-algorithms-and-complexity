import json,itertools,collections
pairs=json.load(open('b2_3729_rti_bms_pairs.json'))
def acquire(rows,joint):
 n=100;active=set(range(len(rows)));P=set();Q=set()
 costs={('r',i):1 for i in active}
 if joint:costs.update({('v',v):4 for v in range(n)})
 residual=costs.copy();cert=[]
 # token order row before variable, numeric ID
 def key(t):return (t[0]!='r',t[1])
 while True:
  occ=[{0:[],1:[]} for v in range(n)]
  for i in sorted(active):
   for v,b in rows[i]:
    if v not in P:occ[v][b].append(i)
  W=None
  for v in range(n):
   D=occ[v]
   for b in (0,1):
    if len(D[b])>=2 and len(D[1-b])>=1:
     W=[('r',D[b][0]),('r',D[b][1]),('r',D[1-b][0])]
     if joint:W.append(('v',v))
     break
   if W:break
  if W is None:break
  d=min(residual[t] for t in W)
  for t in W:residual[t]-=d
  x=min((t for t in W if residual[t]==0),key=key);cert.append(dict(witness=W,dual=d,deleted=x))
  if x[0]=='r':active.remove(x[1]);Q.add(x[1])
  else:P.add(x[1])
 cost=len(Q)+4*len(P);dual=sum(c['dual'] for c in cert)
 assert cost<=(4 if joint else 3)*dual and min(residual.values())>=0
 return active,P,Q,cert,dual
def orient_solve(rows,active,pins):
 n=100;x=[0]*n
 for v,b in pins.items():x[v]=b
 # drop already satisfied pinned rows, remove all pinned bits otherwise
 R={}
 for i in active:
  row=rows[i]
  if any(v in pins and pins[v]==b for v,b in row):continue
  R[i]=[(v,b) for v,b in row if v not in pins]
 occ=[{0:[],1:[]} for _ in range(n)]
 for i,r in R.items():
  for v,b in r:occ[v][b].append(i)
 edges=[];anchors=set()
 for v,D in enumerate(occ):
  pos,neg=D[1],D[0]
  if not pos and not neg:continue
  if not pos or not neg:
   x[v]=int(bool(pos));anchors.update(pos or neg)
  else:
   assert len(pos)==len(neg)==1
   edges.append((pos[0],neg[0],v))
 adj={i:[] for i in R}
 for e,(a,b,v) in enumerate(edges):adj[a].append((b,e));adj[b].append((a,e))
 def direct(e,dest):
  a,b,v=edges[e];x[v]=int(dest==a)
 seen=set();loss=0
 for r in sorted(R):
  if r in seen:continue
  comp={r};queue=[r];es=set()
  for j in queue:
   for k,e in adj[j]:
    es.add(e)
    if k not in comp:comp.add(k);queue.append(k)
  seen|=comp
  A=sorted(comp&anchors);seed=set();assigned=set()
  if A:seed={A[0]}
  elif len(es)<len(comp):seed={min(comp)};loss+=1
  else:
   # choose one non-tree edge, find unique path in spanning tree
   start=min(comp);par={start:None};q=[start];tree=set()
   for j in q:
    for k,e in adj[j]:
     if k not in par:par[k]=(j,e);q.append(k);tree.add(e)
   e0=min(es-tree);a,b,v=edges[e0]
   previous={a:None};qq=[a]
   for j in qq:
    if j==b:break
    for k,e in adj[j]:
     if e in tree and k not in previous:previous[k]=(j,e);qq.append(k)
   # orient tree path a->...->b and nontree edge b->a.
   direct(e0,a);assigned.add(e0);seed={a,b};z=b
   while z!=a:
    u,e=previous[z];direct(e,z);assigned.add(e);seed.add(u);z=u
  q=sorted(seed);vis=set(seed)
  for j in q:
   for k,e in adj[j]:
    if k not in vis:vis.add(k);q.append(k);direct(e,k);assigned.add(e)
  for e in es-assigned:direct(e,edges[e][0])
  assert vis==comp
 def U(ids):return sum(all(x[v]!=b for v,b in rows[i]) for i in ids)
 assert U(active)==loss
 return x,loss,U(range(len(rows)))
out=[]
for p in pairs:
 for side in ('RTI','BMS'):
  s=p[side];rows=s['rows']
  for mode in ('row','joint'):
   A,P,Q,cert,dual=acquire(rows,mode=='joint')
   best=None;branches=0
   if len(P)<=10:
    for bits in itertools.product((0,1),repeat=len(P)):
     pins=dict(zip(sorted(P),bits));x,loss,U=orient_solve(rows,A,pins);branches+=1
     if best is None or (U,loss,x)<(best['U'],best['retained_loss'],best['word']):best=dict(U=U,retained_loss=loss,word=x,pins=pins)
    assert best is not None and best['retained_loss']==0
   r=dict(pair=p['pair'],side=side,mode=mode,m=len(rows),paid=len(Q),pin=len(P),cost=len(Q)+4*len(P),dual=dual,paid_owners=sorted(Q),pinned=sorted(P),certificates=cert,branches=branches,best=best,status='verified' if best is not None else 'UNKNOWN_pins_gt10')
   out.append(r);print({k:v for k,v in r.items() if k not in ('paid_owners','pinned','certificates','best')},'U',best['U'] if best else None,flush=True)
 json.dump(out,open('b2_3740_rti_bms_mixed_paid_result.json','w'))
