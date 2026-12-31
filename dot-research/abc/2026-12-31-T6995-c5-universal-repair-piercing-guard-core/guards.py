"""Complete outside-guard certificate for every absent target of the actual physical banks."""
from pathlib import Path
import collections,itertools as I,json
from core import dot,mask
from circuits import circuits
D=Path(__file__).parent;C=I.combinations
def submasks(m):
 s=m
 while True:
  yield s
  if not s:return
  s=(s-1)&m
def run():
 O=[];tot=collections.Counter()
 for x in json.load(open(D/'banks.json')):
  P=x['P'];n=len(P);B=1<<n;M=B-1;Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]];CR=circuits(Y);best=[None]*B;stats=collections.Counter();H=collections.Counter()
  for a,b in CR:
   for u,v in ((a,b),(b,a)):
    if u&B:continue
    size=(v&M).bit_count();cert=(size,u,v)
    for s in submasks(M&~(u|v)):
     t=u|s
     if best[t] is None or cert<best[t]:best[t]=cert
     stats['assignments']+=1
  # Every certificate is a genuine signed cofactor circuit verified in circuits(Y).
  bysize=collections.Counter();worst=0;minimal=collections.Counter()
  for t,A in enumerate(best):
   if A is None:continue
   k=t.bit_count();q,u,v=A;assert q<=3 and u&t==u and not(v&t)
   H[k,q]+=1;stats['absent_targets']+=1;worst=max(worst,q)
   # Check absence already on selected target plus chosen at-most-three outside labels,
   # from support-only dependence (pole fixed, all selected rows present).
   outside=v&M;assert not(outside&t) and (u|v)&~(t|outside|B)==0
   if k<=4 and not any(best[s] is not None for s in submasks(t)if s!=t):
    assert q<=5-k;minimal[k,q]+=1;stats['minimal_targets']+=1
  print(x['name'],'max outside guards',worst,'min absent guard profiles',sorted(minimal.items()),dict(stats),flush=True);tot.update(stats)
  # Record every actual certificate; compressed by deterministic best table to support replay.
  O.append(dict(name=x['name'],outside_guard_hist=[[list(k),v]for k,v in sorted(H.items())],minimal_guard_hist=[[list(k),v]for k,v in sorted(minimal.items())],certificates=best,stats=dict(stats)))
 print('TOTAL',dict(tot),flush=True)
 (D/'guards-replay.json').write_text(json.dumps(dict(controls=O,total=dict(tot)),separators=(',',':'),sort_keys=True))
if __name__=='__main__':run()
