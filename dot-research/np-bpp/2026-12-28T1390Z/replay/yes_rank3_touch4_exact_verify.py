import json,glob,collections,sys,time,itertools,hashlib
from fractions import Fraction as F
from pathlib import Path
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='4ae62e8f2bd788be4d8485967abdd5bd16a1f826376d510137a0188631a83502';R=json.loads(raw)['rows'];N=len(R)
import struct
alias=json.load(open(sys.argv[2]));bb=open(sys.argv[3],'rb').read();k,w=struct.unpack_from('<II',bb);B=8*w;dict0=[int.from_bytes(bb[8+i*B:8+(i+1)*B],'little') for i in range(k)];pinfile=json.load(open(sys.argv[4]));assert pinfile['raw_sha256']==hashlib.sha256(raw).hexdigest();pins={int(p['normal'],16).bit_length()-1:(int(p['normal'],16),p['required']) for p in pinfile['pins']};assert len(pins)==142
ordered=sorted(pins.items(),reverse=True);a=[];s=[]
for i,z in alias['read']:
 v=dict0[i] if i>=0 else 0
 for j,(w,c) in ordered:
  if v>>j&1:v^=w;z^=c
 a.append(v);s.append(z)
assert len(a)==N and all(a[i]^a[j]^a[k]==0 and s[i]^s[j]^s[k]==1 for i,j,k in R)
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
v5={x for U in F3 for x in U if x not in D};F4={U for U in seen if sum(x in D for x in U)==4 and any(x in v5 for x in U)};assert len(F4)==6528;F5=set(F3)
summary=[]
for resultfile in sys.argv[5:]:
 data=json.load(open(resultfile));assert data['raw_sha256']==hashlib.sha256(raw).hexdigest();unary=True
 for rec in data['records']:
  mode=rec['mode'];bank=set((x,) for x in D)|full2
  F3=F5 if mode=='rank3_ge5_virtual' else F5|F4
  if mode in ('rank3_ge5_virtual','touch4'):
   bank|=F3
   for U in F3:
    bank.update((x,) for x in U)
    for x,y in itertools.combinations(U,2):bank.add(tuple(sorted((x,y,x^y))))
  assert len(bank)==rec['bank'];coords=set(C)|{x for U in bank for x in U};assert len(coords)==rec['equations'];actual=collections.defaultdict(F);total=F(0);un=F(0);seen_atoms=set()
  def get_span(U):
   sp={0:0};b=[]
   for x in U:
    if x not in sp:k=len(b);b.append(x);sp.update({a^x:v|(1<<k) for a,v in list(sp.items())})
   assert len(sp)==len(U)+1
   return sp,len(b)
  for cert in rec['certificate_atoms']:
   U=tuple(int(x,16) for x in cert['U']);e=cert['phase'];t=F(cert['t']);assert U in bank and t>=0 and (U,e) not in seen_atoms;seen_atoms.add((U,e));sp,d=get_span(U);assert 0<=e<1<<d;total+=t
   if len(U)==1:un+=t
   for x in U:actual[x]+=t*(-1 if (sp[x]&e).bit_count()%2 else 1)
  assert all(actual[x]==C.get(x,0) for x in coords) and total<=const; assert const-total==F(rec['exact_beta_4Q3']); assert (total==const and un>=0) if unary else True
  du={int(x,16):F(v) for x,v in rec['dual_sparse'].items()};assert set(du)<=coords;dc=F(rec.get('dual_const','0'));checks=0
  for U in bank:
   sp,d=get_span(U)
   for e in range(1<<d):
    lhs=dc+sum(du.get(x,F(0))*(-1 if (sp[x]&e).bit_count()%2 else 1) for x in U);assert lhs<=(-1 if len(U)==1 else 0) if unary else lhs<=1;checks+=1
  dual_obj=sum(du.get(x,F(0))*v for x,v in C.items())+dc*const;assert dual_obj==(-un if unary else total) and checks==rec['columns']
  item={'mode':mode,'unary_objective':unary,'exact_columns_checked':checks,'primal_atoms':len(seen_atoms),'dual_atoms':len(du),'primal_dual_objective':str(dual_obj),'exact_beta_4Q':str(const-total),'unary_mass':str(un)};summary.append(item);print(json.dumps(item),flush=True)
print(json.dumps({'verified':summary,'scope':'exact rationals only, no numeric optimization in verifier'}))
