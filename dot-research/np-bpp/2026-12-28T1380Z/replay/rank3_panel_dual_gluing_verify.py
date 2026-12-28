import json,glob,collections,sys,time,itertools,hashlib
from fractions import Fraction as F
from pathlib import Path
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e';R=json.loads(raw)['rows'];N=len(R);p=Path(sys.argv[2]);man=json.loads((p/'nav-fixed-N40320-post-chart-independent-readout-manifest-20261227.json').read_text());types=[];ids=[]
for n in man['type_parts']+man['map_parts']:
 b=(p/n['name']).read_bytes();assert hashlib.sha256(b).hexdigest()==n['sha256'];x=json.loads(b);assert len(x)==n['count'];(types if n in man['type_parts'] else ids).extend(x)
a=[int(types[i][0],16) for i in ids];s=[types[i][1] for i in ids];assert len(a)==N and all(a[i]^a[j]^a[k]==0 and s[i]^s[j]^s[k]==1 for i,j,k in R)
D=set(a)-{0};C=collections.Counter()
for x,b in zip(a,s):C[x]+=3 if b else -3
C[0]+=N # exactly 4 Q3 constant on true odd chart
C={x:v for x,v in C.items() if v};const=C.pop(0);planes={tuple(sorted((a[i],a[j],a[k]))) for i,j,k in R if a[i] and a[j] and a[k]};full2=set(planes)
Ds=sorted(D)
for i,x in enumerate(Ds):
 for y in Ds[i+1:]:
  if x^y in D:full2.add(tuple(sorted((x,y,x^y))))
# Predeclared extension: actual physical rank2 planes, plus any actual c; take distinct rank3 flats with >=5 of 7 actual normals.
F3=set();seen=set();hist=collections.Counter()
for P in sorted(planes):
 for c in Ds:
  if c in P:continue
  U=tuple(sorted((*P,c,*(c^x for x in P))))
  if U in seen:continue
  seen.add(U);k=sum(v in D for v in U);hist[k]+=1
  if k>=5:F3.add(U)
print(json.dumps({'actual_normals':len(D),'nonzero_net':len(C),'constant_4Q':const,'actual_planes':len(planes),'full2':len(full2),'candidate_rank3_hist':dict(hist),'kept_rank3':len(F3)}),flush=True)
rec=json.load(open(sys.argv[3]))['records'][0];assert rec['mode']=='actual_rank2' and rec['dual_const']=='-3';du={int(x,16):F(v) for x,v in rec['dual_sparse'].items()};mu={x:-du.get(x,F(0))/3 for x in D};assert all(abs(v)<1 for v in mu.values());assert const+sum(c*mu[x] for x,c in C.items())==0
# Every rank2 local law is actual nonnegative, and singleton phases nonzero.
checks=0;minprob=F(1);vmu={};ownership=collections.Counter()
for P in full2:
 x,y=P[:2];assert x^y==P[2]
 for i,j in itertools.product([0,1],repeat=2):
  pr=(1+(-1)**i*mu[x]+(-1)**j*mu[y]+(-1)**(i+j)*mu[x^y])/4;assert pr>=0;checks+=1
for U in sorted(F3):
 present=set(U)&D;virt=set(U)-D;assert len(present)==5 and len(virt)==2
 ff=[P for P in full2 if set(P)<=set(U)];assert len(ff)==2 and len(set(ff[0])&set(ff[1]))==1 and set(ff[0])|set(ff[1])==present
 l=next(iter(set(ff[0])&set(ff[1])));p=next(x for x in ff[0] if x!=l);q=next(x for x in ff[1] if x!=l);assert virt=={p^q,p^q^l}
 prob={}
 for i,j,k in itertools.product([0,1],repeat=3):
  a=(1+(-1)**i*mu[l]+(-1)**j*mu[p]+(-1)**(i+j)*mu[l^p])/4
  b=(1+(-1)**i*mu[l]+(-1)**k*mu[q]+(-1)**(i+k)*mu[l^q])/4
  mass=(1+(-1)**i*mu[l])/2;assert mass>0 and a>=0 and b>=0
  prob[i,j,k]=a*b/mass;checks+=1
 assert sum(prob.values())==1
 # Verify actual marginals literal, then virtuals.
 for x,mask in [(l,(1,0,0)),(p,(0,1,0)),(p^l,(1,1,0)),(q,(0,0,1)),(q^l,(1,0,1)),(p^q,(0,1,1)),(p^q^l,(1,1,1))]:
  val=sum(pr*(-1)**sum(a*b for a,b in zip(mask,bits)) for bits,pr in prob.items());assert abs(val)<1
  if x in mu:assert mu[x]==val
  else:ownership[x]+=1;assert x not in vmu;vmu[x]=val
  minprob=min(minprob,(1-abs(val))/2)
assert len(vmu)==1104 and max(ownership.values())==1 and minprob>0
print(json.dumps({'actual_normals':len(D),'full_rank2':len(full2),'rank3_panels':len(F3),'virtual_normals':len(vmu),'max_virtual_panel_ownership':max(ownership.values()),'nonnegative_local_checks':checks,'minimum_unary_probability':str(minprob),'exact_zero_Q_expectation':True,'scope':'signed rank2 pseudo-law conditional-independent overlap gluing; all actual/virtual strict unary, does not claim global true distribution'}))
