# Independent allword verification of actual grouped quadratic certificate.
import json,sys,itertools
rows=json.load(open(sys.argv[1]));cert=json.load(open(sys.argv[2]))['records'];out=[]
for R,K in zip(rows,cert):
 assert R['seed']==K['seed'];n=R['N'];Rs=R['rows']
 if not K['certificate_exists']:continue
 W=[int(z,16)for z in K['canonical_relation_bitmasks']];b=int(K['b_hex'],16);q=K['quadratic_terms']
 B=[]
 for r,c in enumerate(Rs):
  B.append((r,0,tuple(c)))
  for i in range(n):B.append((r,1,(i,)+tuple(c)))
  for i,j in itertools.combinations(c,2):B.append((r,2,(i,j)))
 assert len(B)==K['testers']
 # each test contributes XOR of relation bits when true, independent of polynomial coefficient construction.
 masks=[sum(1<<h for h,w in enumerate(W)if w>>k&1)for k in range(len(B))]
 def Q(z):return sum((z>>i&1)*(z>>j&1)for i,j in q)%2
 assert Q(b)==1
 best=n;hist={}
 for x in range(1<<n):
  bits=[x>>i&1 for i in range(n)];u=[0]*n
  for m,(r,t,a)in zip(masks,B):
   if t==0:val=1^(sum(bits[i]for i in a)%2)
   elif t==1:val=bits[a[0]]*(1^(sum(bits[i]for i in a[1:])%2))
   else:val=bits[a[0]]*bits[a[1]]
   if val:u[r]^=m
  v=0
  for a in u:v^=a
  assert v==b and all(Q(a)==0 for a in u)
  bad=[r for r,c in enumerate(Rs)if sum(bits[i] for i in c)!=1]
  assert all(a==0 for r,a in enumerate(u)if r not in bad)
  assert len(bad)>=2
  best=min(best,len(bad));hist[len(bad)]=hist.get(len(bad),0)+1
 assert best==K['actual_min_bad']
 out.append({'seed':R['seed'],'words':1<<n,'actual_min_bad':best,'histogram':hist,'certificate_terms':len(q)})
print(json.dumps({'scope':'independent literal allcube checker','records':out},indent=2))
