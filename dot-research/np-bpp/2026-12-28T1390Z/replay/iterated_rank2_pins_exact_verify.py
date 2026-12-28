import json,struct,hashlib,collections,itertools,sys
from fractions import Fraction as F
raw=open(sys.argv[1],'rb').read();obj=json.loads(raw);N=len(obj['rows']);R=obj['rows'];a=json.load(open(sys.argv[2]));bb=open(sys.argv[3],'rb').read();data=json.load(open(sys.argv[4]));assert hashlib.sha256(raw).hexdigest()==data['raw_sha256'];assert hashlib.sha256(open(sys.argv[2],'rb').read()).hexdigest()==data['alias_sha256'];assert hashlib.sha256(bb).hexdigest()==data['dict_sha256'];k,w=struct.unpack_from('<II',bb);B=8*w;D0=[int.from_bytes(bb[8+i*B:8+(i+1)*B],'little') for i in range(k)];a0=[D0[i] if i>=0 else 0 for i,z in a['read']];s0=[z for i,z in a['read']]
def rank(V):
 b={}
 for v in V:
  while v:
   j=v.bit_length()-1
   if j in b:v^=b[j]
   else:b[j]=v;break
 return len(b)
d0=rank(set(a0));assert d0+rank(sum(1<<i for i in row) for row in R)==N;assert all(a0[i]^a0[j]^a0[k]==0 and s0[i]^s0[j]^s0[k]==1 for i,j,k in R)
pins={}
def red(v,z):
 for j,(w,c) in sorted(pins.items(),reverse=True):
  if v>>j&1:v^=w;z^=c
 return v,z
def add(v,z):
 v,z=red(v,z)
 if not v:assert z==0;return
 pins[v.bit_length()-1]=(v,z)
def sp(U):
 S={0:0};b=[]
 for x in U:
  if x not in S:j=len(b);b.append(x);S.update({a^x:v|(1<<j) for a,v in list(S.items())})
 assert len(S)==len(U)+1;return S,len(b)
summary=[]
for rec in data['records']:
 aa=[];ss=[]
 for v,z in zip(a0,s0):v,z=red(v,z);aa.append(v);ss.append(z)
 assert all(aa[i]^aa[j]^aa[k]==0 and ss[i]^ss[j]^ss[k]==1 for i,j,k in R);D=set(aa)-{0};assert rank(D)==rec['rank_before']==d0-len(pins)
 C=collections.Counter()
 for x,z in zip(aa,ss):C[x]+=3 if z else -3
 C[0]+=N;C={x:v for x,v in C.items() if v};const=C.pop(0,0);bank={(x,) for x in D}|{tuple(sorted((x,y,x^y))) for x,y in itertools.combinations(D,2) if x^y in D};actual=collections.defaultdict(F);total=F(0);un=F(0);eq=[];seen=set()
 for cert in rec['certificate_atoms']:
  U=tuple(int(x,16) for x in cert['U']);e=cert['phase'];t=F(cert['t']);assert U in bank and (U,e) not in seen and t>0;seen.add((U,e));S,d=sp(U);assert 0<=e<1<<d
  for x in U:actual[x]+=t*(-1 if (S[x]&e).bit_count()%2 else 1)
  total+=t
  if len(U)==1:un+=t;eq.append((U[0],1-e))
 assert all(actual[x]==C.get(x,0) for x in D) and total==const;assert un==F(rec['unary_mass']);assert eq==[(int(a['normal'],16),a['required']) for a in rec['new_pin_equations']]
 du={int(x,16):F(v) for x,v in rec['dual_sparse'].items()};dc=F(rec['dual_const']);assert set(du)<=D;checks=0
 for U in bank:
  S,d=sp(U)
  for e in range(1<<d):
   lhs=dc+sum(du.get(x,F(0))*(-1 if (S[x]&e).bit_count()%2 else 1) for x in U);assert lhs<=(-1 if len(U)==1 else 0);checks+=1
 assert checks==rec['LP_cols'] and sum(du.get(x,F(0))*c for x,c in C.items())+const*dc==-un
 before=len(pins)
 for v,z in eq:add(v,z)
 assert len(pins)-before==rec['gain'];summary.append({'rank_before':rec['rank_before'],'rank_after':d0-len(pins),'unary_mass':str(un),'unary_atoms':len(eq),'exact_columns_checked':checks})
assert pins=={int(v['normal'],16).bit_length()-1:(int(v['normal'],16),v['required']) for v in data['pins']};print(json.dumps({'raw_sha256':data['raw_sha256'],'full_phase_rank':d0,'pins_rank':len(pins),'records':summary,'scope':'exact arithmetic only, all actual coefficients, every dual inequality, full raw GF2 row rank independently recomputed; no target data'}))
