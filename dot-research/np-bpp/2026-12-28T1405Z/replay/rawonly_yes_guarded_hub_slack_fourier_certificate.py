import json,hashlib,sys,collections
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R)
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
assert d==449 and len(B)==N-d and all(a[i]^a[j]^a[k]==0 for i,j,k in R)
S=set(a)-{0};m={h:sum(x^h in S for x in S)//2 for h in S};h=min(m,key=lambda x:(-m[x],x));assert m[h]==816
j=h.bit_length()-1;aa=[v^h if v>>j&1 else v for v in a]
s=sorted(set(aa)-{0});idx={v:i for i,v in enumerate(s)};n=len(s);assert n==816
allps={tuple(sorted(idx[aa[i]] for i in r)) for r in R if all(aa[i] for i in r)}
rr={};ps=[]
for p in sorted(allps):
 v=sum(1<<i for i in p)
 while v:
  k=v.bit_length()-1
  if k in rr:v^=rr[k]
  else:rr[k]=v;ps.append(p);break
assert len(ps)==368
atoms=[];records=[];acc=collections.defaultdict(F);INF=10*N
def add(B,e,weight):
 sp={0:0}
 for q in B:
  assert q not in sp
  k=len(sp).bit_length()-1;sp.update({v^q:x|(1<<k) for v,x in list(sp.items())})
 atoms.append({'basis':[hex(q) for q in B],'phase':e,'lambda_4Q':weight})
 t=F(weight,len(sp))
 for q,z in sp.items():acc[q]+=t*(-1 if (z&e).bit_count()%2 else 1)
for mode in (0,1):
 fixed=0;cost=[[0,0] for v in s]
 for v,u in zip(a,aa):
  z=1^(((v>>j)&1)*mode)
  if u:cost[idx[u]][0]+=z;cost[idx[u]][1]+=1-z
  else:fixed+=z
 fs={p:[0 if v.bit_count()%2==0 else INF for v in range(8)] for p in ps};fs.update({(i,):w for i,w in enumerate(cost)})
 remaining=set(range(n));width=0;mx=0;count=0;start=len(atoms)
 while remaining:
  inc=collections.defaultdict(list)
  for p in fs:
   for i in p:inc[i].append(p)
  v=min(remaining,key=lambda i:(len(set(k for p in inc[i] for k in p)-{i}),len(inc[i]),i));touch=inc[v];nb=tuple(sorted(set(k for p in touch for k in p)-{v}));width=max(width,len(nb));pos={k:i for i,k in enumerate(nb)}
  tab=[];out=[]
  for x in range(1<<len(nb)):
   costs=[sum(fs[p][sum((z if i==v else x>>pos[i]&1)<<k for k,i in enumerate(p))] for p in touch) for z in (0,1)];tab.append(costs);out.append(min(costs))
  basis=[];sp={0:0}
  for i in (v,)+nb:
   q=s[i]
   if q not in sp:k=len(basis);basis.append(q);sp.update({z^q:x|(1<<k) for z,x in list(sp.items())})
  r=len(basis);mx=max(mx,r+1)
  for e in range(1<<r):
   z=(sp[s[v]]&e).bit_count()%2;m=sum(((sp[s[i]]&e).bit_count()%2)<<k for k,i in enumerate(nb));u=tab[m][z];w=out[m]
   assert u<INF and w<INF;count+=1
   if u>w:add([h]+basis,mode|(e<<1),6*(u-w))
  for p in touch:del fs[p]
  if nb:fs[nb]=[x+y for x,y in zip(out,fs[nb])] if nb in fs else out
  else:fixed+=out[0]
  remaining.remove(v)
 records.append({'mode':mode,'W':fixed,'Q3':(3*fixed-N)//2,'width':width,'max_guarded_rank':mx,'positive_slack_atoms':len(atoms)-start,'local_profiles_checked':count})
base=min(v['W'] for v in records);beta=6*base-2*N;assert beta==0
for x in records:
 if x['W']>base:add([h],x['mode'],6*(x['W']-base))
cnt=collections.Counter(a);C=collections.Counter({q:3*w for q,w in cnt.items()});C[0]+=N;acc[0]+=beta
assert all(acc.get(q,0)==C.get(q,0) for q in set(acc)|set(C))
out={'scope':'raw-only full odd chart guarded hub phase min-sum slack certificate, no prior LP or assumed necessary hub; both phases covered by genuine indicators','raw_sha256':hashlib.sha256(raw).hexdigest(),'rank':d,'hub':hex(h),'normals':len(S),'records':records,'min_W':base,'beta_4Q':beta,'atoms_count':len(atoms),'coefficient_count':len(set(acc)|set(C)),'max_indicator_rank':max(len(x['basis']) for x in atoms),'fourier_identity_exact':True,'atoms':atoms}
open(sys.argv[2],'w').write(json.dumps(out,indent=2)+'\n')
print({k:v for k,v in out.items() if k!='atoms'},flush=True)
