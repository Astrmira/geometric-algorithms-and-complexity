import json,struct,sys,hashlib,collections,itertools,time,math
from fractions import Fraction as F
import numpy as np
raw=open(sys.argv[1],'rb').read();R=json.loads(raw)['rows'];N=len(R);assert N==40320
assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e'
A=[sum(1<<i for i in r) for r in R]
alias=json.load(open(sys.argv[2]));bb=open(sys.argv[3],'rb').read();k,w=struct.unpack_from('<II',bb);B=8*w;D0=[int.from_bytes(bb[8+i*B:8+(i+1)*B],'little') for i in range(k)]
a0=[D0[i] if i>=0 else 0 for i,z in alias['read']];s0=[z for i,z in alias['read']]
assert all(a0[i]^a0[j]^a0[k]==0 and s0[i]^s0[j]^s0[k]==1 for i,j,k in R)
p=json.load(open(sys.argv[4]));q=json.load(open(sys.argv[5]))
# Row-span witness elimination: each pivot stores its verified derivation in original row IDs.
basis={}
def add_row(v,index):
 proof=1<<index
 while v:
  j=v.bit_length()-1
  if j not in basis:basis[j]=(v,proof);return True
  u,w=basis[j];v^=u;proof^=w
 return False
for i,v in enumerate(A):add_row(v,i)
assert len(basis)==N-448
print('raw_rank',len(basis),flush=True)
Uproof=[];Ures=[]
def preprocess_witness():
 Uproof.clear();Ures.clear()
 for i in range(N):
  if i not in basis:Uproof.append(0);Ures.append(1<<i);continue
  v,p=basis[i];v^=1<<i;r=0
  while v:
   bit=v&-v;j=bit.bit_length()-1;p^=Uproof[j];r^=Ures[j];v^=bit
  Uproof.append(p);Ures.append(r)
def witness(v):
 p=0;r=0
 while v:
  bit=v&-v;j=bit.bit_length()-1;p^=Uproof[j];r^=Ures[j];v^=bit
 assert r==0
 return p
def normal_rep(aa):
 rep={0:0}
 nb={}
 for i,a in enumerate(aa):
  if a in rep:continue
  v=1<<i;rep[a]=v
  while a:
   j=a.bit_length()-1
   if j in nb:u,w=nb[j];a^=u;v^=w
   else:nb[j]=(a,v);break
 def f(a):
  if a in rep:return rep[a]
  v=0;orig=a
  while a:
   j=a.bit_length()-1;u,w=nb[j];a^=u;v^=w
  rep[orig]=v
  return v
 return f,len(nb)
def charge(aa,rec,extra):
 preprocess_witness()
 f,d=normal_rep(aa)
 assert d==N-len(basis)
 den=math.lcm(*(F(c['t']).denominator for c in rec['certificate_atoms']))
 charges=collections.Counter();input_terms=0
 def take(v,weight):
  nonlocal input_terms
  if v:
   proof=witness(v);assert proof
   charges[proof]+=weight;input_terms+=1
 for i,a in enumerate(aa):take((1<<i)^f(a),6*den)
 for atom in rec['certificate_atoms']:
  U=[int(s,16) for s in atom['U']];t=F(atom['t']);sp={0:0}
  for u in U:
   if u not in sp:sp.update({a^u:v^f(u) for a,v in list(sp.items())})
  assert len(sp)==len(U)+1
  for u in U:
   weight=2*t*den;assert weight.denominator==1
   take(sp[u]^f(u),int(weight))
 out=np.zeros(N+extra,dtype=np.int64);total=0;mx=0;bytecount=(N+extra+7)//8
 for w,c in charges.items():
  l=w.bit_count();mx=max(mx,l);total+=l
  out+=c*np.unpackbits(np.frombuffer(w.to_bytes(bytecount,'little'),dtype=np.uint8),bitorder='little')[:N+extra].astype(np.int64)
 return [F(int(x),den) for x in out],f,dict(phase_rank=d,distinct_witnesses=len(charges),terms=input_terms,max_witness_size=mx,total_distinct_witness_row_ids=total,den=den)
start=time.monotonic()
c0,f0,stats0=charge(a0,p['records'][0],0)
pins=[]
for atom in p['records'][0]['certificate_atoms']:
 if len(atom['U'])!=1:continue
 a=int(atom['U'][0],16);v=f0(a);e=atom['phase'];assert v.bit_count()==1
 i=v.bit_length()-1;bits=(1-e)^s0[i]
 pins.append((i,bits,2*F(atom['t'])))
stats0.update(max_raw_charge=str(max(c0)),sum_raw_charge=str(sum(c0)),seconds=time.monotonic()-start,pin_count=len(pins));print('stage0',stats0,flush=True)
for j,(i,b,weight) in enumerate(pins):add_row(1<<i,N+j)
assert len(basis)==N-307
# The independently certified echelon pin chart used by stage1 must be the same as concrete tracked pins.
P={int(x['normal'],16).bit_length()-1:(int(x['normal'],16),x['required']) for x in p['pins']}
aa=[];ss=[]
for v,z in zip(a0,s0):
 for j,(u,b) in sorted(P.items(),reverse=True):
  if v>>j&1:v^=u;z^=b
 aa.append(v);ss.append(z)
assert all(aa[i]==0 and ss[i]==b for i,b,_ in pins)
assert all(aa[i]^aa[j]^aa[k]==0 and ss[i]^ss[j]^ss[k]==1 for i,j,k in R)
start=time.monotonic();c1,f1,stats1=charge(aa,q['records'][0],len(pins))
rho=max(c1[N+j]/w for j,(_,_,w) in enumerate(pins));beta=F(q['records'][0]['exact_beta_4Q3'])
comb=[u*rho+v for u,v in zip(c0,c1[:N])];bound=beta/max(comb)
stats1.update(max_raw_charge=str(max(c1[:N])),sum_raw_charge=str(sum(c1[:N])),max_pin_charge=str(max(c1[N:])),rho=str(rho),combined_max_charge=str(max(comb)),beta_scaled4=str(beta),legal_D_lower=str(bound),legal_D_lower_float=float(bound),seconds=time.monotonic()-start)
print('stage1',stats1,flush=True)
result={'scope':'finite actual certificate lift on full odd chart; chosen Gaussian row-span witnesses and exact rational compensation, no optimized congestion and no uniform gap claim','stage0':stats0,'stage1':stats1,'pin_rows':[[i,b,str(w)] for i,b,w in pins],'stage0_actual_charges':[str(x) for x in c0],'stage1_actual_and_pin_charges':[str(x) for x in c1],'combined_actual_charges':[str(x) for x in comb]}
open(sys.argv[6],'w').write(json.dumps(result,indent=2)+'\n')
