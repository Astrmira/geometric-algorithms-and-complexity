#!/usr/bin/env python3
"""Fixed verified mixed/private elimination + actual high-only degree reclassification and exact component matching."""
import collections,itertools,json,hashlib,sys
def basis(vs):
 B={}
 for x in vs:
  while x:
   j=x.bit_length()-1
   if j in B:x^=B[j]
   else:B[j]=x;break
 return list(B.values())
def run(p,raw=None,mp=None):
 C=json.load(open(p));name=C['name'];N=C['N'];initial={tuple(r):w for r,w in C['initial_rows']};mass=dict(C['class_mass']);pin=dict(C['pins']);R=[tuple(r) for r,w in C['residual_rows']];W={tuple(r):w for r,w in C['residual_rows']};L=set(C['low']);H=set(C['high']);F=collections.defaultdict(set)
 for r in R:
  for v in r:F[v].add(r)
 mix=[r for r in R if set(r)&H and set(r)&L];lowrows=[r for r in R if set(r)<=L];core=[r for r in R if set(r)<=H]
 assert len(mix)+len(lowrows)+len(core)==len(R)
 for r in mix:assert len(set(r)&H)==1 and all(len(F[v])==1 for v in r if v in L)
 lowbank={v for v in C['packing'] if F[v]<=set(lowrows)};assert all(sum(v in lowbank for v in r)==1 for r in lowrows)
 # Reclassify ONLY the exact retained core using distinct rowtype degree.
 G=collections.defaultdict(set)
 for i,r in enumerate(core):
  for v in r:G[v].add(i)
 small={v for v in G if len(G[v])<=2};large=sorted(set(G)-small);vi={v:i for i,v in enumerate(sorted(G))};n=len(vi)
 M=[sum(1<<vi[v] for v in r) for r in core]
 piv={}
 for x in M:
  b=1
  while x:
   j=x.bit_length()-1
   if j in piv:x^=piv[j][0];b^=piv[j][1]
   else:piv[j]=(x,b);break
  else:assert b==0
 x0=0
 for j in sorted(piv):
  if (piv[j][0]&x0).bit_count()%2!=piv[j][1]:x0|=1<<j
 K=[]
 for j in range(n):
  if j in piv:continue
  x=1<<j
  for k in sorted(piv):
   if (piv[k][0]&x).bit_count()%2:x|=1<<k
  K.append(x)
 assert all((r&x0).bit_count()%2==1 for r in M) and all((r&x).bit_count()%2==0 for r in M for x in K)
 li={v:i for i,v in enumerate(large)};off=sum(((x0>>vi[v])&1)<<li[v] for v in large)
 B=basis(sum(((x>>vi[v])&1)<<li[v] for v in large) for x in K)
 rank=len(B);assert rank<=12
 # Actual low-label graph connected components, precompute exact row-mask matching tables.
 adj=[set() for r in core]
 for v in small:
  if len(G[v])==2:a,b=G[v];adj[a].add(b);adj[b].add(a)
 seen=set();parts=[];local_states=0;candidate_subsets=0
 for i in range(len(core)):
  if i in seen:continue
  S=[i];seen.add(i)
  for j in S:
   for k in sorted(adj[j]-seen):seen.add(k);S.append(k)
  assert len(S)<=4
  local={j:k for k,j in enumerate(S)}
  vs=sorted(v for v in small if G[v]<=set(S))
  masks=[sum(1<<local[j] for j in G[v]) for v in vs];table={}
  for code in range(1<<len(vs)):
   candidate_subsets+=1;u=0;sel=[]
   for k,v in enumerate(vs):
    if code>>k&1:
     if u&masks[k]:break
     u|=masks[k];sel.append(v)
   else:table.setdefault(u,sel)
  local_states+=len(table);parts.append((S,table))
 rows=[sum(1<<li[v] for v in r if v in li) for r in core];sols=[];valid_profiles=0;fail_overlap=0;fail_local=0;checks=0
 for code in range(1<<rank):
  z=off
  for j,x in enumerate(B):
   if code>>j&1:z^=x
  occup=[(r&z).bit_count() for r in rows]
  if max(occup)>1:fail_overlap+=1;continue
  chosen={v for v in large if z>>li[v]&1}
  for S,table in parts:
   checks+=1;q=sum(1<<i for i,j in enumerate(S) if occup[j]==0)
   if q not in table:fail_local+=1;break
   chosen.update(table[q])
  else:
   valid_profiles+=1
   assert all(sum(v in chosen for v in r)==1 for r in core)
   for r in mix:
    if not chosen.intersection(r):chosen.add(min(set(r)&L))
   chosen|=lowbank;chosen|={v for v,b in pin.items() if b}
   assert all(sum(v in chosen for v in r)==1 for r in initial)
   assert sum(mass.get(v,0) for v in chosen)*3==N
   sols.append(sorted(chosen))
 assert fail_overlap+fail_local+valid_profiles==1<<rank
 out=dict(name=name,N=N,mixed=len(mix),low_only=len(lowrows),core_rows=len(core),core_active=len(G),large=len(large),small=len(small),core_chart_dim=len(K),large_rank=rank,component_size_hist=dict(collections.Counter(len(S) for S,t in parts)),local_states=local_states,local_subsets=candidate_subsets,projected_profiles=1<<rank,fail_overlap=fail_overlap,fail_local=fail_local,valid_profiles=valid_profiles,component_checks=checks,exact='YES' if sols else 'NO',selected_normalized_classes=sols[0] if sols else None,normalization_sha=hashlib.sha256(open(p,'rb').read()).hexdigest())
 if raw:
  assert hashlib.sha256(open(raw,'rb').read()).hexdigest()==C['raw_input_sha'] and hashlib.sha256(open(mp,'rb').read()).hexdigest()==C['map_input_sha']
  RR=json.load(open(raw))['rows'];rd=json.load(open(mp))['read'];norm=[v if v>=0 else -2+b for v,b in rd];assert dict(collections.Counter(tuple(sorted(norm[j] for j in r)) for r in RR))==initial
  if sols:
   first=None
   for chosen0 in sols:
    chosen=set(chosen0);x=bytes(int(v in chosen) for v in norm)
    assert len(x)==N and sum(x)==N//3 and all(sum(x[j] for j in r)==1 for r in RR)
    if first is None:first=x
   out.update(physical_W=sum(first),physical_D=0,physical_word_sha=hashlib.sha256(first).hexdigest(),physical_row_checks=len(RR)*len(sols),physical_profiles_checked=len(sols))
 print(json.dumps(out));return out
if __name__=='__main__':run(*sys.argv[1:])
