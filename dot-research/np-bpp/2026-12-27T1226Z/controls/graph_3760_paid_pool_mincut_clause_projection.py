#!/usr/bin/env python3
import collections,itertools,json,hashlib,sys
from pathlib import Path
exec(Path(__file__).with_name('graph_3754_fixed_source_zero_pool_replay.py').read_text().split('def run(')[0].split('import collections,hashlib,json,sys\n')[1])
exec(Path(__file__).with_name('graph_3756_weighted_response_mincut_control.py').read_text().split('def graph_oracle')[0].split('import collections,itertools,json,sys\n')[1])
def cut_certificate(C):
 u=C.u.copy();const=C.c;edges=[];n=len(C.n);source=n;sink=n+1
 for (i,j),a in C.p.items():
  assert a<=0
  if a:edges.append((i,j,-a));u[i]+=a
 for i,a in u.items():
  if a>=0:edges.append((i,sink,a))
  else:const+=a;edges.append((source,i,-a))
 inf=1+sum(w for a,b,w in edges);edges.extend((a,b,inf) for a,b in C.h)
 edges=[(a,b,w) for a,b,w in edges if w]
 adj=[[] for _ in range(n+2)];refs=[]
 for a,b,w in edges:
  f=[b,w,len(adj[b])];refs.append(f);adj[a].append(f);adj[b].append([a,0,len(adj[a])-1])
 flow=0
 while True:
  lev=[-1]*(n+2);lev[source]=0;q=[source]
  for a in q:
   for b,w,j in adj[a]:
    if w and lev[b]<0:lev[b]=lev[a]+1;q.append(b)
  if lev[sink]<0:break
  at=[0]*(n+2)
  def dfs(a,f):
   if a==sink:return f
   while at[a]<len(adj[a]):
    e=adj[a][at[a]];b,w,j=e
    if w and lev[b]==lev[a]+1:
     z=dfs(b,min(f,w))
     if z:e[1]-=z;adj[b][j][1]+=z;return z
    at[a]+=1
   return 0
  while True:
   f=dfs(source,10**18)
   if not f:break
   flow+=f
 assert flow<inf
 side={i for i,x in enumerate(lev) if x>=0};cert_edges=[(a,b,w,w-e[1]) for (a,b,w),e in zip(edges,refs)]
 # Independently validate capacity, conservation and matching cut value.
 bal=collections.Counter()
 for a,b,w,f in cert_edges:
  assert 0<=f<=w;bal[a]+=f;bal[b]-=f
 assert all(v==0 for i,v in bal.items() if i not in (source,sink))
 assert bal[source]==flow and bal[sink]==-flow and sum(w for a,b,w,f in cert_edges if a in side and b not in side)==flow
 return const+flow,{v:int(i in side) for v,i in C.n.items()},dict(nodes=[[str(v),i] for v,i in C.n.items()],source=source,sink=sink,constant=const,flow=flow,source_side=sorted(side),edges=cert_edges)
def run(path,raw=None,mp=None):
 C=json.load(open(path));N=C['N'];name=C['name'];initial={tuple(r):w for r,w in C['initial_rows']};mass=dict(C['class_mass']);pins=dict(C['pins'])
 R=[tuple(r) for r,w in C['residual_rows']];W={tuple(r):w for r,w in C['residual_rows']};oldH=set(C['high']);oldL=set(C['low']);F0=collections.defaultdict(set)
 for r in R:
  for v in r:F0[v].add(r)
 mix=[r for r in R if set(r)&oldH and set(r)&oldL];lo=[r for r in R if set(r)<=oldL];core=[r for r in R if set(r)<=oldH]
 assert all(len(set(r)&oldH)==1 and all(len(F0[v])==1 for v in r if v in oldL) for r in mix)
 lowbank={v for v in C['packing'] if F0[v]<=set(lo)};assert all(sum(v in lowbank for v in r)==1 for r in lo)
 cnt=collections.Counter(v for r in core for v in r);H={v for v in cnt if cnt[v]>=3};L=set(cnt)-H
 F,parts=matching_parts(core,L);protected=set();regions=[]
 for S,tab in parts:
  B=sorted(set().union(*(set(core[a]) for a in S))&H)
  if not any(set(core[a])&L for a in S) or any(len(set(core[a])&H)>1 for a in S):
   protected.update(B);continue
  regions.append((S,B,tab))
 P=H-protected;required=set();cut=Cut();clause_count=0;hittable=0;rec=[]
 for v in sorted(P):cut.var(('pin',v))
 for i,(S,B,tab) in enumerate(regions):
  # Actual exact response table for every raw variable phase (not affine-restricted).
  g={}
  for z in range(1<<len(B)):
   hs={v for j,v in enumerate(B) if z>>j&1};need=sum(1<<j for j,a in enumerate(S) if not hs.intersection(core[a]))
   massneed=sum(W[core[a]] for j,a in enumerate(S) if need>>j&1)
   cov=max(sum(W[core[a]] for j,a in enumerate(S) if u>>j&1) for u in tab if u&~need==0)
   g[z]=massneed-cov
  allowed=sorted(set(B)&P);bad=[z for z,d in g.items() if d>0]
  if len(B)==3 and bad==[7]:
   clause_count+=1
   if allowed:required.add(min(allowed));hittable+=1
  # phi for candidate pins only (protected labels never pinned).
  pi=[B.index(v) for v in allowed];phi={0:0}
  for z in range(1,1<<len(allowed)):
   mask=sum(1<<pi[j] for j in range(len(pi)) if z>>j&1);phi[z]=max(d for b,d in g.items() if b&mask==0)
  # Every threshold must have exact graph-cut representation; no unverified submodularity assertion.
  levels=sorted(set(phi.values())-{0});last=0
  for j,l in enumerate(levels):
   weight=l-last;last=l;zero=[s for s,d in phi.items() if d<l];minimal=[s for s in zero if s and not any(t and t!=s and t&s==t for t in zero)]
   znode=('z',i,j)
   if len(zero)==1:
    for v in allowed:cut.hard(('pin',v),znode)
    cut.add((0,1,znode),(1,0,None),weight)
   elif len(zero)==len(phi):pass
   else:
    assert len(minimal)==1
    Q= minimal[0];assert all((s in zero)==(s==0 or s&Q==Q) for s in phi)
    wnode=('w',i,j)
    for v in allowed:cut.hard(('pin',v),znode)
    for j,v in enumerate(allowed):
     if Q>>j&1:cut.hard(wnode,('pin',v))
    cut.add((0,1,znode),(1,-1,wnode),weight)
  rec.append(dict(rows=S,boundary=B,allowed=allowed,g=list(g.values()),phi=list(phi.values()),clause_shape=len(B)==3 and bad==[7]))
 # Force required labels using dominating penalty (sum max losses +1).
 inf=1+sum(max(r['phi']) for r in rec)
 for v in required:cut.add((1,-1,('pin',v)),(1,0,None),inf)
 opt,z,cutcert=cut_certificate(cut);Z={v for v in P if z['pin',v]};assert required<=Z
 paid=sum(r['phi'][sum(1<<i for i,v in enumerate(r['allowed']) if v in Z)] for r in rec);assert paid==opt
 removed=[(S,B,tab) for S,B,tab in regions if Z.intersection(B)];deleted=set().union(*(set(S) for S,B,t in removed));new=[r for i,r in enumerate(core) if i not in deleted];assert not any(set(r)&Z for r in new)
 V=sorted(set().union(*map(set,new)));vi={v:i for i,v in enumerate(V)};cntn=collections.Counter(v for r in new for v in r);J=sorted(v for v,d in cntn.items() if d>=3);K=set(V)-set(J);ji={v:i for i,v in enumerate(J)}
 p={}
 for r in new:
  a=sum(1<<vi[v] for v in r);b=1
  while a:
   j=a.bit_length()-1
   if j in p:a^=p[j][0];b^=p[j][1]
   else:p[j]=(a,b);break
  else:assert b==0
 x0=0
 for j in sorted(p):
  if (p[j][0]&x0).bit_count()%2!=p[j][1]:x0|=1<<j
 chart=[]
 for j in range(len(V)):
  if j in p:continue
  a=1<<j
  for k in sorted(p):
   if (p[k][0]&a).bit_count()%2:a|=1<<k
  chart.append(a)
 eqs=[sum(1<<vi[v] for v in r) for r in new];assert all((a&x0).bit_count()%2==1 for a in eqs) and all((a&x).bit_count()%2==0 for a in eqs for x in chart)
 off=sum(((x0>>vi[v])&1)<<ji[v] for v in J);BB=basis(sum(((x>>vi[v])&1)<<ji[v] for v in J) for x in chart);assert len(BB)<=12
 Fn,part=matching_parts(new,K);solutions=[];scores=[];checks=0
 for code in range(1<<len(BB)):
  a=off
  for j,b in enumerate(BB):
   if code>>j&1:a^=b
  chosen={v for v in J if a>>ji[v]&1};oc=[sum(v in chosen for v in r) for r in new]
  if any(c>1 for c in oc):continue
  for S,tab in part:
   checks+=1;need=sum(1<<i for i,r in enumerate(S) if oc[r]==0)
   if need not in tab:break
   chosen.update(tab[need])
  else:
   assert all(sum(v in chosen for v in r)==1 for r in new)
   for S,B,tab in removed:
    need=sum(1<<i for i,j in enumerate(S) if not chosen.intersection(core[j]))
    cov=max((sum(W[core[j]] for i,j in enumerate(S) if u>>i&1),u) for u in tab if u&~need==0)[1];chosen.update(tab[cov])
   assert all(sum(v in chosen for v in r)<=1 for r in core)
   for r in mix:
    if not chosen.intersection(r):chosen.add(min(set(r)&oldL))
   chosen|=lowbank;chosen|={v for v,b in pins.items() if b}
   counts={r:sum(v in chosen for v in r) for r in initial};assert max(counts.values())<=1
   D=sum(initial[r] for r,c in counts.items() if c==0);WW=sum(mass.get(v,0) for v in chosen);assert 3*WW==N-D and D<=paid
   scores.append(D);solutions.append((D,sorted(chosen)))
 out=dict(name=name,N=N,clause_count=clause_count,hittable=hittable,required=sorted(required),pinned=sorted(Z),paid=paid,removed_regions=len(removed),removed_rowtypes=len(deleted),removed_actual_mass=sum(W[core[i]] for i in deleted),residual_rows=len(new),residual_classes=len(V),residual_high=len(J),residual_chart_dim=len(chart),residual_high_rank=len(BB),profiles=1<<len(BB),feasible=len(solutions),component_checks=checks,D_hist=dict(collections.Counter(scores)),best_D=min(scores) if scores else None)
 if raw and solutions:
  assert hashlib.sha256(open(raw,'rb').read()).hexdigest()==C['raw_input_sha'] and hashlib.sha256(open(mp,'rb').read()).hexdigest()==C['map_input_sha']
  RR=json.load(open(raw))['rows'];rd=json.load(open(mp))['read'];norm=[v if v>=0 else -2+b for v,b in rd];assert dict(collections.Counter(tuple(sorted(norm[j] for j in r)) for r in RR))==initial
  D,sel=min(solutions);sel=set(sel);x=bytes(int(v in sel) for v in norm);counts=[sum(x[j] for j in r) for r in RR];assert max(counts)<=1 and sum(c!=1 for c in counts)==D and sum(x)*3==N-D
  out.update(best_W=sum(x),best_sha=hashlib.sha256(x).hexdigest(),physical_row_checks=N,selected_normalized_classes=sorted(sel))
 out.update(normalization_sha=hashlib.sha256(open(path,'rb').read()).hexdigest(),cost_factors=rec,cut_certificate=cutcert,removed_region_rows=[[list(core[a]) for a in S] for S,B,t in removed])
 print(json.dumps(out));return out
if __name__=='__main__':run(*sys.argv[1:])
