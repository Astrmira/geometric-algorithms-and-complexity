# Source is used ONLY after blind inversion, as independent labelled-up-to-sign control.
import sys,json,collections,itertools,hashlib
O=json.load(open(sys.argv[1]))['formulas'][int(sys.argv[2])];R=json.load(open(sys.argv[3]));forms=[O['clauses'],R['clauses']];n=168;m=280
major=[];adj={};col={}
for z,C in enumerate(forms):
 assert len(C)==m;cnt=collections.Counter(l for c in C for l in c);maj={v:int(cnt[v]>cnt[-v]) for v in range(1,n+1)};assert all(cnt[v]+cnt[-v]==5 for v in maj);major.append(maj)
 for v in range(n+m):adj[z,v]=[];col[z,v]=int(v>=n)
 for j,c in enumerate(C):
  for l in c:
   i=abs(l)-1;s=int((l>0)==bool(maj[i+1]));adj[z,i].append(((z,n+j),s));adj[z,n+j].append(((z,i),s))
rounds=[]
while True:
 key={v:(col[v],tuple(sorted((s,col[w]) for w,s in adj[v]))) for v in col};q={k:i for i,k in enumerate(sorted(set(key.values())))};new={v:q[k] for v,k in key.items()};rounds.append(len(q));old=len(set(col.values()));col=new
 if len(q)==old:break
left={};right={}
for z in (0,1):
 d=collections.defaultdict(list)
 for i in range(n+m):d[col[z,i]].append(i)
 if z==0:left=d
 else:right=d
assert set(left)==set(right) and all(len(left[k])==len(right[k])==1 for k in left)
mp={left[k][0]+1:right[k][0]+1 for k in left if left[k][0]<n};assert set(mp)==set(range(1,n+1)) and set(mp.values())==set(range(1,n+1))
def trans(l):
 v=abs(l);u=mp[v];sg=(l>0)==bool(major[0][v]);return u if sg==bool(major[1][u]) else -u
assert {tuple(sorted(trans(l) for l in c)) for c in forms[0]}=={tuple(sorted(c)) for c in forms[1]}
res={'source_seed':O['seed'],'raw_sha256':R['raw_sha256'],'WL_signed_colors_by_round':rounds,'unique_vertex_colors':len(left),'exact_signed_clause_isomorphism':True,'variable_map':mp,'relative_sign_switch':{v:int(major[0][v]!=major[1][mp[v]]) for v in mp}}
open(sys.argv[4],'w').write(json.dumps(res,indent=2)+'\n');print({k:v for k,v in res.items() if k not in ('variable_map','relative_sign_switch')})
