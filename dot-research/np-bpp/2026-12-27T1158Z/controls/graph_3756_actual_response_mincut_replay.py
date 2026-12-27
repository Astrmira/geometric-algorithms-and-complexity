from pathlib import Path
import collections,itertools,json,hashlib,sys
exec(Path(__file__).with_name('graph_3756_weighted_response_mincut_control.py').read_text().split('# Actual semantic K4')[0])
def run(path):
 C=json.load(open(path));R=[tuple(r) for r,w in C['residual_rows']];oldH=set(C['high']);weights=dict((tuple(r),w) for r,w in C['residual_rows']);out=[]
 for stage,rows in [('initial',R),('reclassified',[r for r in R if set(r)<=oldH])]:
  F=collections.defaultdict(set)
  for i,r in enumerate(rows):
   for v in r:F[v].add(i)
  L={v for v in F if len(F[v])<=2};H=set(F)-L;adj=[set() for r in rows]
  for v in L:
   if len(F[v])==2:a,b=F[v];adj[a].add(b);adj[b].add(a)
  seen={};stats=collections.Counter();tests=0;records=[]
  for i in range(len(rows)):
   if i in seen:continue
   q=[i];seen[i]=0;bad=False
   for a in q:
    for b in sorted(adj[a]):
     if b in seen:
      if seen[b]==seen[a]:bad=True
     else:seen[b]=1-seen[a];q.append(b)
   if bad or any(len(set(rows[a])&H)>1 for a in q) or not any(set(rows[a])&L for a in q):stats['skipped']+=1;continue
   U=[a for a in q if seen[a]==0];V=[a for a in q if seen[a]==1];E=sorted((a,b) for a in U for b in adj[a])
   hh={a:next(iter(set(rows[a])&H)) for a in q if set(rows[a])&H};P={a for a in q if any(v in L and len(F[v])==1 for v in rows[a])};w={a:weights[rows[a]] for a in q}
   loc=collections.defaultdict(set)
   for a,h in hh.items():loc[h].add(seen[a])
   cross=sum(len(x)>1 for x in loc.values());allh=sorted(loc)
   vals=verify(U,V,E,hh,P,w);tests+=len(vals);stats['eligible']+=1;stats['cross_label_components']+=cross>0;stats['zero_worst_loss']+=vals[0]==0
   records.append(dict(rows=[list(rows[a]) for a in q],boundary=allh,cross=cross,phase_pinned_threshold_values=vals))
  out.append(dict(stage=stage,stats=dict(stats),all_pin_subset_tests=tests,records=records,max_loss=max((r['phase_pinned_threshold_values'][0] for r in records),default=0)))
 result=dict(case=C['name'],normalization_sha=hashlib.sha256(open(path,'rb').read()).hexdigest(),stages=out)
 json.dump(result,open(Path(__file__).parent / ('graph_3756_'+C['name']+'_actual_result.json'),'w'),separators=(',',':'))
 print(C['name'],[(r['stage'],r['stats'],r['all_pin_subset_tests'],r['max_loss']) for r in out])
for p in sys.argv[1:]:run(p)
