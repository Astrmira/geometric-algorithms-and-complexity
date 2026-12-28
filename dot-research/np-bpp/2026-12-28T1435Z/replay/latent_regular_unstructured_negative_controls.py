# Pure fixed regular 3SAT-5 structural controls. Same counts/sign splits, no degree-padding gadgets.
# Does NOT establish hardness or high-girth B2 image, only failure of the measured source recognizers.
import random,itertools,collections,sys,json,hashlib
n=168;m=280;out=[];data=[]
for seed in range(16):
 r=random.Random(9208101+seed);stub=[v for v in range(1,n+1) for _ in range(5)];attempt=0
 while True:
  attempt+=1;r.shuffle(stub);S=[tuple(stub[i:i+3]) for i in range(0,len(stub),3)]
  if all(len(set(c))==3 for c in S) and len({tuple(sorted(c)) for c in S})==m:break
 types=[2]*120+[1]*48;r.shuffle(types);occ=collections.defaultdict(list)
 for j,c in enumerate(S):
  for k,v in enumerate(c):occ[v].append((j,k))
 CS=[list(c) for c in S]
 for v,oc in sorted(occ.items()):
  l=list(oc);r.shuffle(l);minor=types[v-1];sg=r.choice((-1,1))
  for j,k in l[:minor]:CS[j][k]*=sg
  for j,k in l[minor:]:CS[j][k]*=-sg
 C=[tuple(c) for c in CS];lit=collections.defaultdict(list)
 for j,c in enumerate(C):
  for i,l in enumerate(c):lit[l].append((j,i))
 bins=collections.Counter(tuple(j for j,k in sorted(oc)) for oc in occ.values());twins=sum(v*(v-1)//2 for v in bins.values())
 # exact narrow universal consistent-neighbor peel of literal selection CSP.
 rem=set(range(len(C)));rounds=[]
 while rem:
  drop=[]
  for j in sorted(rem):
   L=[[p for p,k in lit[-l] if p in rem and p!=j] for l in C[j]]
   if not any(len(set(t))==3 for t in itertools.product(*L)):drop.append(j)
  if not drop:break
  rem.difference_update(drop);rounds.append(len(drop))
 record={'seed':9208101+seed,'permutation_attempts':attempt,'variables':n,'clauses':m,'same_neighborhood_pairs':twins,'universal_peel_removed':m-len(rem),'rounds':rounds,'clause_supports_with_multiplicity4':sum(v>=4 for v in collections.Counter(tuple(sorted(map(abs,c))) for c in C).values())}
 out.append(record);data.append({'seed':record['seed'],'clauses':C})
open(sys.argv[1],'w').write(json.dumps({'scope':'pure random regular same-degree and sign-count formula controls; no hardness, no physical compilation','records':out,'formulas':data},separators=(',',':'))+'\n');print(out)
