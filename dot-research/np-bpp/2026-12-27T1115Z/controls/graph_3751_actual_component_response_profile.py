#!/usr/bin/env python3
import collections,itertools,json,sys,hashlib
def basis(vs):
 B={}
 for x in vs:
  while x:
   j=x.bit_length()-1
   if j in B:x^=B[j]
   else:B[j]=x;break
 return list(B.values())
def run(path):
 C=json.load(open(path));H=set(C['high']);R=[tuple(r) for r,w in C['residual_rows'] if set(r)<=H];F=collections.defaultdict(set)
 for i,r in enumerate(R):
  for v in r:F[v].add(i)
 L={v for v in F if len(F[v])<=2};J=sorted(set(F)-L);V=sorted(F);vi={v:i for i,v in enumerate(V)};ji={v:i for i,v in enumerate(J)}
 p={}
 for r in R:
  x=sum(1<<vi[v] for v in r);b=1
  while x:
   k=x.bit_length()-1
   if k in p:x^=p[k][0];b^=p[k][1]
   else:p[k]=(x,b);break
  else:assert b==0
 o=0
 for k in sorted(p):
  if (p[k][0]&o).bit_count()%2!=p[k][1]:o|=1<<k
 K=[]
 for k in range(len(V)):
  if k in p:continue
  x=1<<k
  for j in sorted(p):
   if (p[j][0]&x).bit_count()%2:x|=1<<j
  K.append(x)
 rows=[sum(1<<vi[v] for v in r) for r in R];assert all((o&a).bit_count()%2==1 for a in rows) and all((x&a).bit_count()%2==0 for x in K for a in rows)
 adj=[set() for r in R]
 for v in L:
  if len(F[v])==2:a,b=F[v];adj[a].add(b);adj[b].add(a)
 seen=set();hist=collections.Counter();records=[]
 for i in range(len(R)):
  if i in seen:continue
  S=[i];seen.add(i)
  for a in S:
   for b in sorted(adj[a]-seen):seen.add(b);S.append(b)
  assert len(S)<=4
  low=sorted(v for v in L if F[v]<=set(S));B=sorted(set().union(*(set(R[a]) for a in S))&set(J));bi={v:i for i,v in enumerate(B)}
  local={r:i for i,r in enumerate(S)};masks=[sum(1<<local[r] for r in F[v]) for v in low];table=set()
  for mask in range(1<<len(low)):
   u=0
   for j,m in enumerate(masks):
    if mask>>j&1:
     if u&m:break
     u|=m
   else:table.add(u)
  off=sum(((o>>vi[v])&1)<<bi[v] for v in B)
  P=basis(sum(((x>>vi[v])&1)<<bi[v] for v in B) for x in K)
  accepted=[];failed=[]
  for t in range(1<<len(P)):
   z=off
   for j,x in enumerate(P):
    if t>>j&1:z^=x
   oc=[sum(z>>bi[v]&1 for v in R[a] if v in bi) for a in S]
   ok=max(oc)<=1 and sum(1<<j for j,x in enumerate(oc) if x==0) in table
   (accepted if ok else failed).append(t)
  hist[(len(S),len(B),len(P),len(accepted),len(failed))]+=1
  records.append(dict(rows=[list(R[a]) for a in S],boundary=B,rank=len(P),origin=off,basis=P,accepted=accepted,failed=failed))
 normals={v:sum(((x>>vi[v])&1)<<i for i,x in enumerate(K)) for v in J}
 forms=sorted(set(normals.values()));assert 0 not in forms and len(basis(forms))==len(forms)
 fi={f:j for j,f in enumerate(forms)};clauses=[]
 for rec in records:
  if not rec['failed']:continue
  assert len(rec['failed'])==1 and rec['rank']==3 and len(rec['boundary'])==3
  code=rec['failed'][0];z=rec['origin']
  for j,a in enumerate(rec['basis']):
   if code>>j&1:z^=a
  cl=[]
  for i,v in enumerate(rec['boundary']):
   bit=(z>>i&1)^(o>>vi[v]&1)
   cl.append((fi[normals[v]],bit)) # Forbidden combination, each variable must differ from its bit in >=1 slot.
  assert len({v for v,b in cl})==3
  clauses.append(cl)
 sat=0
 for z in range(1<<len(forms)):
  sat+=all(any((z>>v&1)!=b for v,b in r) for r in clauses)
 out=dict(name=C['name'],phase_rank=len(forms),clauses=clauses,exact_phase_assignments=sat,components=len(records),universal=sum(not r['failed'] for r in records),nonuniversal=sum(bool(r['failed']) for r in records),hist=[[list(k),v] for k,v in sorted(hist.items())],records=records,parent_sha=hashlib.sha256(open(path,'rb').read()).hexdigest())
 json.dump(out,open('graph_3751_'+C['name']+'_result.json','w'),separators=(',',':'));print({k:v for k,v in out.items() if k!='records'})
for p in sys.argv[1:]:run(p)
