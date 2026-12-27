#!/usr/bin/env python3
"""Independent exact verifier for measured min-pay zero-pin projection and physical packing."""
import ast,collections,itertools,json,hashlib,sys
def run(p,q,raw=None,mp=None):
 C=json.load(open(p));D=json.load(open(q));assert hashlib.sha256(open(p,'rb').read()).hexdigest()==D['normalization_sha'];N=C['N']
 oldH=set(C['high']);core=[tuple(r) for r,w in C['residual_rows'] if set(r)<=oldH];W={tuple(r):w for r,w in C['residual_rows']};F=collections.defaultdict(set)
 for i,r in enumerate(core):
  for v in r:F[v].add(i)
 H={v for v in F if len(F[v])>=3};L=set(F)-H;adj=[set() for r in core]
 for v in L:
  if len(F[v])==2:a,b=F[v];adj[a].add(b);adj[b].add(a)
 seen=set();regions=[];protected=set()
 for i in range(len(core)):
  if i in seen:continue
  S=[i];seen.add(i)
  for a in S:
   for b in sorted(adj[a]-seen):seen.add(b);S.append(b)
  B=sorted(set().union(*(set(core[a]) for a in S))&H)
  if not any(set(core[a])&L for a in S) or any(len(set(core[a])&H)>1 for a in S):protected.update(B);continue
  regions.append((S,B))
 P=H-protected;rec=D['cost_factors'];assert len(rec)==len(regions)
 req=set();total=0
 for i,((S,B),r) in enumerate(zip(regions,rec)):
  assert r['rows']==S and r['boundary']==B
  low=sorted(v for v in L if F[v]<=set(S));valid=[]
  for k in range(1<<len(low)):
   chosen=[v for j,v in enumerate(low) if k>>j&1];U=set().union(*(F[v] for v in chosen))
   if len(U)==sum(len(F[v]) for v in chosen):valid.append(U)
  g=[]
  for k in range(1<<len(B)):
   active={a for a in S if not any((k>>j&1) and v in core[a] for j,v in enumerate(B))}
   g.append(sum(W[core[a]] for a in active)-max(sum(W[core[a]] for a in U) for U in valid if U<=active))
  assert g==r['g'];allowed=sorted(set(B)&P);assert allowed==r['allowed'];bad=[i for i,x in enumerate(g) if x]
  if len(B)==3 and bad==[7] and allowed:req.add(min(allowed))
  phi=[0]
  for k in range(1,1<<len(allowed)):
   forbid=sum(1<<B.index(v) for j,v in enumerate(allowed) if k>>j&1);phi.append(max(g[s] for s in range(len(g)) if s&forbid==0))
  assert phi==r['phi'];total+=max(phi)
 assert req==set(D['required'])
 cert=D['cut_certificate'];ids={ast.literal_eval(v):i for v,i in cert['nodes']};source=cert['source'];sink=cert['sink'];side=set(cert['source_side']);assert source in side and sink not in side
 unary=collections.Counter();pair=collections.Counter();hard=[];const=0
 for i,r in enumerate(rec):
  vlist=r['allowed'];phi=r['phi'];last=0
  for j,l in enumerate(sorted(set(phi)-{0})):
   w=l-last;last=l;zeros=[s for s,d in enumerate(phi) if d<l];minimal=[s for s in zeros if s and not any(t and t!=s and t&s==t for t in zeros)]
   if len(zeros)==1:
    zz=ids['z',i,j];unary[zz]+=w
    hard.extend((ids['pin',v],zz) for v in vlist)
   elif len(zeros)==len(phi):pass
   else:
    assert len(minimal)==1;Q=minimal[0];assert all((s in zeros)==(s==0 or s&Q==Q) for s in range(len(phi)))
    zz=ids['z',i,j];ww=ids['w',i,j];unary[zz]+=w;pair[tuple(sorted((zz,ww)))]-=w
    hard.extend((ids['pin',v],zz) for v in vlist);hard.extend((ww,ids['pin',v]) for t,v in enumerate(vlist) if Q>>t&1)
 for v in req:unary[ids['pin',v]]-=total+1;const+=total+1
 arcs=[]
 for (a,b),c in pair.items():
  assert c<=0
  if c:arcs.append((a,b,-c));unary[a]+=c
 for a,c in unary.items():
  if c>=0:arcs.append((a,sink,c))
  else:arcs.append((source,a,-c));const+=c
 big=1+sum(w for a,b,w in arcs);arcs.extend((a,b,big) for a,b in hard)
 assert collections.Counter((a,b,w) for a,b,w in arcs if w)==collections.Counter((a,b,w) for a,b,w,f in cert['edges'])
 assert const==cert['constant']
 bal=collections.Counter()
 for a,b,w,f in cert['edges']:
  assert 0<=f<=w;bal[a]+=f;bal[b]-=f
 assert all(v==0 for i,v in bal.items() if i not in (source,sink))
 flow=cert['flow'];assert bal[source]==flow and bal[sink]==-flow and sum(w for a,b,w,f in cert['edges'] if a in side and b not in side)==flow
 Z={v for v in P if ids['pin',v] in side};assert Z==set(D['pinned']) and req<=Z
 pay=sum(r['phi'][sum(1<<i for i,v in enumerate(r['allowed']) if v in Z)] for r in rec);assert pay==D['paid']==const+flow
 chosen=set(D['selected_normalized_classes']);initial={tuple(r):w for r,w in C['initial_rows']};mass=dict(C['class_mass']);counts={r:sum(v in chosen for v in r) for r in initial};assert max(counts.values())<=1
 d=sum(initial[r] for r,x in counts.items() if x==0);w=sum(mass.get(v,0) for v in chosen);assert d==D['best_D'] and w==D['best_W'] and 3*w==N-d and d<=pay
 if raw:
  assert hashlib.sha256(open(raw,'rb').read()).hexdigest()==C['raw_input_sha'] and hashlib.sha256(open(mp,'rb').read()).hexdigest()==C['map_input_sha']
  RR=json.load(open(raw))['rows'];rd=json.load(open(mp))['read'];norm=[v if v>=0 else -2+b for v,b in rd];assert dict(collections.Counter(tuple(sorted(norm[j] for j in r)) for r in RR))==initial
  x=bytes(int(v in chosen) for v in norm);assert sum(x)==w and sum(sum(x[j] for j in r)!=1 for r in RR)==d and max(sum(x[j] for j in r) for r in RR)<=1
  assert hashlib.sha256(x).hexdigest()==D['best_sha']
 out=dict(name=D['name'],exact_local_tables=len(rec),mincut_cost=pay,flow_verified=True,actual_W=w,actual_D=d,raw_verified=bool(raw));print(json.dumps(out));return out
if __name__=='__main__':run(*sys.argv[1:])
