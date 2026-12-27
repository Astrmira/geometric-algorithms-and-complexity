#!/usr/bin/env python3
"""Exact whole-label-cube zero-pool restoration on previously normalized actual fixed residuals."""
import collections,hashlib,json,sys
def basis(vs):
 B={}
 for x in vs:
  while x:
   j=x.bit_length()-1
   if j in B:x^=B[j]
   else:B[j]=x;break
 return list(B.values())
def matching_parts(rows,low):
 F=collections.defaultdict(set)
 for i,r in enumerate(rows):
  for v in r:F[v].add(i)
 adj=[set() for r in rows]
 for v in low:
  if len(F[v])==2:a,b=F[v];adj[a].add(b);adj[b].add(a)
 seen=set();parts=[]
 for i in range(len(rows)):
  if i in seen:continue
  S=[i];seen.add(i)
  for a in S:
   for b in sorted(adj[a]-seen):seen.add(b);S.append(b)
  loc={a:i for i,a in enumerate(S)};vs=sorted(v for v in low if F[v]<=set(S));masks=[sum(1<<loc[a] for a in F[v]) for v in vs];tab={}
  for code in range(1<<len(vs)):
   U=0;sel=[]
   for j,v in enumerate(vs):
    if code>>j&1:
     if U&masks[j]:break
     U|=masks[j];sel.append(v)
   else:tab.setdefault(U,sel)
  parts.append((S,tab))
 return F,parts
def run(p,raw=None,mp=None):
 source_path=p;C=json.load(open(p));N=C['N'];name=C['name'];initial={tuple(r):w for r,w in C['initial_rows']};mass=dict(C['class_mass']);pin=dict(C['pins'])
 R=[tuple(r) for r,w in C['residual_rows']];W=dict((tuple(r),w) for r,w in C['residual_rows']);H=set(C['high']);L=set(C['low'])
 # Independently verify exact private peel as in preceding stock proof.
 F0=collections.defaultdict(set)
 for r in R:
  for v in r:F0[v].add(r)
 mix=[r for r in R if set(r)&H and set(r)&L];lo=[r for r in R if set(r)<=L];core=[r for r in R if set(r)<=H]
 assert len(R)==len(mix)+len(lo)+len(core)
 assert all(len(set(r)&H)==1 and all(len(F0[v])==1 for v in r if v in L) for r in mix)
 lowbank={v for v in C['packing'] if F0[v]<=set(lo)};assert all(sum(v in lowbank for v in r)==1 for r in lo)
 # On true exact H-only core reclassify, then greatest safe current zero pool using exact full cube.
 count=collections.Counter(v for r in core for v in r);J={v for v,d in count.items() if d>=3};K=set(count)-J
 F,parts=matching_parts(core,K);protected=set();regions=[]
 for S,table in parts:
  B=sorted(set().union(*(set(core[a]) for a in S))&J)
  if not any(set(core[a])&K for a in S) or any(len(set(core[a])&J)>1 for a in S):
   protected.update(B);continue
  regions.append((S,B,table))
 P=J-protected;Z=set(P);rounds=[]
 while True:
  restore=set();failure=[];tests=0
  for i,(S,B,tab) in enumerate(regions):
   if not Z.intersection(B):continue
   tests+=1;rest=[v for v in B if v not in Z]
   for code in range(1<<len(rest)):
    chosen={v for j,v in enumerate(rest) if code>>j&1};need=sum(1<<j for j,a in enumerate(S) if not chosen.intersection(core[a]))
    if need not in tab:
     restore.update(Z.intersection(B));failure.append(dict(region=i,active_mask=need,chosen=sorted(chosen)));break
  rounds.append(dict(tested=tests,failed=len(failure),restore=sorted(restore),witnesses=failure))
  if not restore:break
  Z-=restore
 removed=[(S,B,tab) for S,B,tab in regions if Z.intersection(B)];deleted=set().union(*(set(S) for S,B,tab in removed));new=[r for i,r in enumerate(core) if i not in deleted];assert not any(set(r)&Z for r in new)
 # Recompute actual remaining parity chart (old affected equations intentionally dropped).
 V=sorted(set().union(*map(set,new)));vi={v:i for i,v in enumerate(V)};n=len(V);newcnt=collections.Counter(v for r in new for v in r);JJ=sorted(v for v,d in newcnt.items() if d>=3);KK=set(V)-set(JJ);ji={v:i for i,v in enumerate(JJ)}
 p={}
 for r in new:
  x=sum(1<<vi[v] for v in r);b=1
  while x:
   j=x.bit_length()-1
   if j in p:x^=p[j][0];b^=p[j][1]
   else:p[j]=(x,b);break
  else:assert b==0
 x0=0
 for j in sorted(p):
  if (p[j][0]&x0).bit_count()%2!=p[j][1]:x0|=1<<j
 chart=[]
 for j in range(n):
  if j in p:continue
  x=1<<j
  for k in sorted(p):
   if (p[k][0]&x).bit_count()%2:x|=1<<k
  chart.append(x)
 eqs=[sum(1<<vi[v] for v in r) for r in new];assert all((a&x0).bit_count()%2==1 for a in eqs) and all((a&x).bit_count()%2==0 for a in eqs for x in chart)
 off=sum(((x0>>vi[v])&1)<<ji[v] for v in JJ);BB=basis(sum(((x>>vi[v])&1)<<ji[v] for v in JJ) for x in chart);assert len(BB)<=12
 Fnew,partnew=matching_parts(new,KK)
 # Verify fixed component sizes here (control only, not a general bound).
 comp_hist=dict(collections.Counter(len(S) for S,t in partnew));local_states=sum(len(t) for S,t in partnew)
 sols=[];checks=0;fail_overlap=fail_match=0
 for code in range(1<<len(BB)):
  z=off
  for j,x in enumerate(BB):
   if code>>j&1:z^=x
  chosen={v for v in JJ if z>>ji[v]&1};occ=[sum(v in chosen for v in r) for r in new]
  if any(c>1 for c in occ):fail_overlap+=1;continue
  for S,tab in partnew:
   checks+=1;need=sum(1<<i for i,r in enumerate(S) if occ[r]==0)
   if need not in tab:fail_match+=1;break
   chosen.update(tab[need])
  else:
   # All disappeared nonzero-pool high labels receive physical zero (universal cube test included them).
   assert not chosen.intersection(Z)
   for S,B,tab in removed:
    need=sum(1<<j for j,a in enumerate(S) if not chosen.intersection(core[a]));assert need in tab;chosen.update(tab[need])
   assert all(sum(v in chosen for v in r)==1 for r in core)
   for r in mix:
    if not chosen.intersection(r):chosen.add(min(set(r)&L))
   chosen |= lowbank;chosen |={v for v,b in pin.items() if b}
   assert all(sum(v in chosen for v in r)==1 for r in initial) and sum(mass.get(v,0) for v in chosen)*3==N
   sols.append(sorted(chosen))
 result=dict(name=name,N=N,input_core_rows=len(core),input_high=len(J),protected=len(protected),initial_pool_size=len(P),initial_pool=sorted(P),protected_ids=sorted(protected),final_pool=sorted(Z),restoration=rounds,removed_regions=len(removed),removed_region_records=[dict(core_positions=S,high_boundary=B,rows=[[list(core[a]),W[core[a]]] for a in S]) for S,B,t in removed],removed_rowtypes=len(deleted),removed_physical_rows=sum(W[core[i]] for i in deleted),remaining_rowtypes=len(new),remaining_classes=len(V),new_high_count=len(JJ),new_chart_dim=len(chart),new_high_rank=len(BB),component_size_hist=comp_hist,local_states=local_states,profile_count=1<<len(BB),component_checks=checks,fail_overlap=fail_overlap,fail_match=fail_match,feasible_profiles=len(sols),exact='YES' if sols else 'NO',one_solution=sols[0] if sols else None,normalization_sha=hashlib.sha256(open(source_path,'rb').read()).hexdigest())
 assert len(sols)+fail_overlap+fail_match==1<<len(BB)
 if raw:
  assert hashlib.sha256(open(raw,'rb').read()).hexdigest()==C['raw_input_sha'] and hashlib.sha256(open(mp,'rb').read()).hexdigest()==C['map_input_sha']
  RR=json.load(open(raw))['rows'];rd=json.load(open(mp))['read'];norm=[v if v>=0 else -2+b for v,b in rd];assert dict(collections.Counter(tuple(sorted(norm[j] for j in r)) for r in RR))==initial
  if sols:
   first=None
   for c in sols:
    chosen=set(c);x=bytes(int(v in chosen) for v in norm);assert sum(x)==N//3 and all(sum(x[j] for j in r)==1 for r in RR)
    if first is None:first=x
   result.update(physical_W=sum(first),physical_D=0,first_sha=hashlib.sha256(first).hexdigest(),physical_row_checks=len(RR)*len(sols))
 print(json.dumps(result));return result
if __name__=='__main__':run(*sys.argv[1:])
