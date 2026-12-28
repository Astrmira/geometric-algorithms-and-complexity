import json,hashlib,sys,collections,time,itertools
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R);assert N==40320
ref=json.load(open(sys.argv[3]))["word"];assert len(ref)==N and [i for i,row in enumerate(R) if sum(ref[j] for j in row)%2==0]==[12526,31300]
B={}
for row in R:
 v=sum(1<<i for i in row)
 while v:
  j=v.bit_length()-1
  if j in B:v^=B[j]
  else:B[j]=v;break
a=[];d=0
for i in range(N):
 if i not in B:a.append(1<<d);d+=1;continue
 v=B[i]^(1<<i);q=0
 while v:
  bit=v&-v;q^=a[bit.bit_length()-1];v^=bit
 a.append(q)
assert d==448 and len(B)==N-d and all(a[i]^a[j]^a[k]==0 for i,j,k in R)
S=sorted(set(a)-{0});idx={v:i for i,v in enumerate(S)};s=len(S);assert s==816
allps={tuple(sorted(idx[a[i]] for i in r)) for r in R if all(a[i] for i in r)}
rr={};ps=[]
for p in sorted(allps):
 v=sum(1<<j for j in p)
 while v:
  j=v.bit_length()-1
  if j in rr:v^=rr[j]
  else:rr[j]=v;ps.append(p);break
assert len(ps)==s-d==368
# Integer min-weight exact DP; hard parity costs cannot be active on true chart.
INF=10*N;cost=[[0,0] for q in S];fixed=0
for v,z in zip(a,ref):
 if v:cost[idx[v]][0]+=z;cost[idx[v]][1]+=1-z
 else:fixed+=z
fs={p:[0 if v.bit_count()%2==0 else INF for v in range(8)] for p in ps}
fs.update({(j,):w for j,w in enumerate(cost)})
replay=[];atoms=[];acc=collections.defaultdict(F);remaining=set(range(s));width=0;maxrank=0;checked=0
while remaining:
 inc=collections.defaultdict(list)
 for p in fs:
  for j in p:inc[j].append(p)
 v=min(remaining,key=lambda j:(len(set(i for sc in inc[j] for i in sc)-{j}),len(inc[j]),j));touch=inc[v];nb=tuple(sorted(set(i for sc in touch for i in sc)-{v}));width=max(width,len(nb));mp={j:k for k,j in enumerate(nb)}
 tab=[];out=[]
 for x in range(1<<len(nb)):
  costs=[sum(fs[p][sum((z if j==v else x>>mp[j]&1)<<i for i,j in enumerate(p))] for p in touch) for z in (0,1)];tab.append(costs);out.append(min(costs))
 # Build true normal bag span and phase coordinates. Scan every genuine restriction of global phase.
 basis=[];sp={0:0}
 for l in (v,)+nb:
  q=S[l]
  if q not in sp:
   n=len(basis);basis.append(q);sp.update({z^q:x|(1<<n) for z,x in list(sp.items())})
 r=len(basis);maxrank=max(maxrank,r);positive=0
 for phase in range(1<<r):
  z=(sp[S[v]]&phase).bit_count()%2;m=sum(((sp[S[j]]&phase).bit_count()%2)<<i for i,j in enumerate(nb))
  x=tab[m][z];y=out[m];assert x<INF and y<INF
  slack=x-y;assert slack>=0;checked+=1
  if slack:
   weight=6*slack;atoms.append({'basis':[hex(x) for x in basis],'phase':phase,'lambda_4Q':weight});positive+=1;t=F(weight,1<<r)
   for q,e in sp.items():acc[q]+=t*(-1 if (e&phase).bit_count()%2 else 1)
 for p in touch:del fs[p]
 if nb:fs[nb]=[a+b for a,b in zip(out,fs[nb])] if nb in fs else out
 else:fixed+=out[0]
 replay.append({'normal':hex(S[v]),'neighbors':len(nb),'bag_rank':r,'positive':positive})
 remaining.remove(v)
assert fixed==13494
beta=6*fixed-2*N;assert beta==324
C=collections.Counter()
for q,z in zip(a,ref):C[q]+=3 if z else -3
C[0]+=N
acc[0]+=beta
assert all(acc[q]==C[q] for q in set(acc)|set(C))
res={'scope':'raw-only exact affine fiber with physical defect rows 12526,31300, positive slack identity 6W-2N=324+sum lambda I; not Q3 outside odd chart','raw_sha256':hashlib.sha256(raw).hexdigest(),'rank':d,'normals':s,'min_W':fixed,'syndrome_rows':[12526,31300],'beta_4Q':beta,'width':width,'max_indicator_rank':maxrank,'local_profiles_checked':checked,'atoms_count':len(atoms),'coefficient_count':len(acc),'fourier_identity_exact':True,'atoms':atoms,'replay':replay}
open(sys.argv[2],'w').write(json.dumps(res,indent=2)+'\n')
print({k:v for k,v in res.items() if k not in ('atoms','replay')},flush=True)
