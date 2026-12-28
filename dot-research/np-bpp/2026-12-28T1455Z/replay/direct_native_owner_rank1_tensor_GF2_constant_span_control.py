# Manufactured left owner lines predeclared random, actual full cube degree2 failure testers.
# Exact constant tensor identity and per-owner rank bound; no generic useful directions.
import sys,json,random,itertools,collections
D=json.load(open(sys.argv[1]));out=[]
for R in D:
 rows=R['rows'];n=R['N'];mons=[0]+[1<<i for i in range(n)]+[(1<<i)|(1<<j) for i,j in itertools.combinations(range(n),2)];idx={m:i for i,m in enumerate(mons)};s=len(mons);bank=[]
 def poly(ms):
  v=0
  for m in ms:v^=1<<idx[m]
  return v
 for r,c in enumerate(rows):
  b=[0]+[1<<i for i in c];bank.append((r,'parity',poly(b)))
  for i in range(n):bank.append((r,'parity_times_'+str(i),poly([m|(1<<i) for m in b])))
  for i,j in itertools.combinations(c,2):bank.append((r,'pair_'+str(i)+'_'+str(j),poly([(1<<i)|(1<<j)])))
 recs=[];best=None
 for h in [2,3]:
  for q in range(64):
   rng=random.Random(420000+q);lines=[rng.randrange(1,1<<h) for _ in rows]
   def tens(v,d):return sum(v<<(i*s) for i in range(h) if d>>i&1)
   B={}
   for j,(r,typ,v) in enumerate(bank):
    z=tens(v,lines[r]);w=1<<j
    while z:
     k=z.bit_length()-1
     if k in B:a,b=B[k];z^=a;w^=b
     else:B[k]=z,w;break
   feasible=[]
   for c in range(1,1<<h):
    z=tens(1,c);w=0
    while z:
     k=z.bit_length()-1
     if k not in B:break
     a,b=B[k];z^=a;w^=b
    if not z:feasible.append((c,w))
   rank=len(feasible).bit_length();assert len(feasible)==(1<<rank)-1;recs.append({'h':h,'seed':420000+q,'constant_subspace_rank':rank})
   if not best or rank>best['rank']:
    bas={};cert=[]
    for c,w in feasible:
     z=c
     while z:
      k=z.bit_length()-1
      if k in bas:z^=bas[k]
      else:bas[k]=z;cert.append((c,w));break
    # Exact polynomial tensor verification for every selected constant.
    cols=[]
    for c,w in cert:
     xx=0;T=[]
     for j,(r,typ,v) in enumerate(bank):
      if w>>j&1:xx^=tens(v,lines[r]);T.append({'owner':r,'type':typ,'monomials':[m for m in mons if v>>idx[m]&1]})
     assert xx==tens(1,c);cols.append({'constant':c,'testers':T})
    best={'rank':rank,'h':h,'seed':420000+q,'owner_lines':lines,'constant_columns':cols}
   if best['rank']>=2:break
  if best['rank']>=2:break
 # If rank>0, rank(B)≤#bad owners pointwise since per owner all columns lie in common line.
 if best['rank']:
  for x in range(1<<n):
   bad=sum(sum(x>>i&1 for i in r)!=1 for r in rows);assert bad>=best['rank']
 out.append({'seed':R['seed'],'N':n,'allword_min_bad':R['allword_min_bad'],'tested_direction_banks':len(recs),'rank_hist':dict(collections.Counter(a['constant_subspace_rank'] for a in recs)),'best':best});print(R['seed'],len(recs),best['rank'])
open(sys.argv[2],'w').write(json.dumps({'scope':'finite actual direct cubic control fixed owner-left GF2 directions, no generic useful structure','records':out},indent=2)+'\n')
