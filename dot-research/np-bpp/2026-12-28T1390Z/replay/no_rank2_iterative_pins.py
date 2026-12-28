import json,struct,hashlib,collections,itertools,time,sys,math
from fractions import Fraction as F
import numpy as np
from scipy.sparse import csr_matrix,vstack
from scipy.optimize import linprog
raw=open(sys.argv[1],'rb').read();assert hashlib.sha256(raw).hexdigest()=='245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e';R=json.loads(raw)['rows'];N=len(R);alias=json.load(open(sys.argv[2]));bb=open(sys.argv[3],'rb').read();k,w=struct.unpack_from('<II',bb);B=8*w;D0=[int.from_bytes(bb[8+i*B:8+(i+1)*B],'little') for i in range(k)];a0=[D0[i] if i>=0 else 0 for i,z in alias['read']];s0=[z for i,z in alias['read']];assert len(a0)==N and all(a0[i]^a0[j]^a0[k]==0 and s0[i]^s0[j]^s0[k]==1 for i,j,k in R)
def rank(vs):
 b={}
 for v in vs:
  while v:
   j=v.bit_length()-1
   if j in b:v^=b[j]
   else:b[j]=v;break
 return len(b)
assert rank(set(a0))==448 and rank(sum(1<<i for i in row) for row in R)+448==N
pins={}
def reduce(v,z=0):
 for j,(w,c) in sorted(pins.items(),reverse=True):
  if (v>>j)&1:v^=w;z^=c
 return v,z
def add(v,z):
 v,z=reduce(v,z)
 if not v:
  if z:raise ValueError('inconsistent necessary pins')
  return False
 pins[v.bit_length()-1]=(v,z);return True
def sp(U):
 S={0:0};b=[]
 for x in U:
  if x not in S:j=len(b);b.append(x);S.update({a^x:v|(1<<j) for a,v in list(S.items())})
 assert len(S)==len(U)+1;return S,len(b)
records=[]
for it in range(12):
 start=time.monotonic();aa=[];ss=[]
 for v,z in zip(a0,s0):q,t=reduce(v,z);aa.append(q);ss.append(t)
 assert all(aa[i]^aa[j]^aa[k]==0 and ss[i]^ss[j]^ss[k]==1 for i,j,k in R)
 count=collections.Counter(aa);D=set(count)-{0};dim=rank(D);assert dim==448-len(pins);M=.5*sum(math.sqrt(count[x]) for x in D);C=collections.Counter()
 for x,z in zip(aa,ss):C[x]+=3 if z else -3
 C[0]+=N;C={x:v for x,v in C.items() if v};const=C.pop(0,0);P={tuple(sorted((x,y,x^y))) for x,y in itertools.combinations(D,2) if x^y in D};bank={(x,) for x in D}|P
 out={'iteration':it,'rank_before':dim,'pins_before':len(pins),'fixed_materials':count.get(0,0),'actual_normals':len(D),'alias_mass_bound_approx':M,'mass_over_sqrtN_approx':M/math.sqrt(N),'rank2_flats':len(P),'const_4Q':const}
 if not D:
  out['exact_word']=all(sum(ss[v] for v in row)==1 for row in R);out['exact_NO_constant_failure']=not out['exact_word'];records.append(out);break
 coords=sorted(set(C)|{x for U in bank for x in U});ix={x:i for i,x in enumerate(coords)};I=[];J=[];V=[];labels=[]
 for U in sorted(bank,key=lambda u:(len(u),u)):
  S,d=sp(U)
  for e in range(1<<d):
   j=len(labels);labels.append((U,e));
   for x in U:I.append(ix[x]);J.append(j);V.append(-1 if (S[x]&e).bit_count()%2 else 1)
 A=csr_matrix((np.array(V,dtype=float),(I,J)),shape=(len(coords),len(labels)));rhs=np.array([C.get(x,0) for x in coords],dtype=float);obj=np.array([-1.0 if len(U)==1 else 0.0 for U,e in labels]);AA=vstack([A,csr_matrix(np.ones((1,len(labels))))],format='csr');ans=linprog(obj,A_eq=AA,b_eq=np.r_[rhs,const],bounds=(0,None),method='highs',options={'time_limit':45.0});out.update({'LP_cols':len(labels),'status':int(ans.status),'message':ans.message})
 if not ans.success:records.append(out);break
 ts=[F(float(z)).limit_denominator(1000000) for z in ans.x];actual=collections.defaultdict(F);atoms=[];ones=[]
 for j,t in enumerate(ts):
  if t==0:continue
  assert t>0;U,e=labels[j];S,d=sp(U)
  for x in U:actual[x]+=t*(-1 if (S[x]&e).bit_count()%2 else 1)
  atoms.append({'U':[hex(x) for x in U],'phase':e,'t':str(t)})
  if len(U)==1:ones.append((U[0],1-e,t))
 assert all(actual[x]==C.get(x,0) for x in coords) and sum(ts)==const
 dual=[F(float(v)).limit_denominator(1000000) for v in ans.eqlin.marginals];du=dual[:-1];dc=dual[-1];objd=sum(F(int(b))*v for b,v in zip(rhs,du))+const*dc;objp=-sum(t for v,z,t in ones);assert objd==objp
 for U,e in labels:
  S,d=sp(U);lhs=dc+sum(du[ix[x]]*(-1 if (S[x]&e).bit_count()%2 else 1) for x in U);assert lhs<=(-1 if len(U)==1 else 0)
 out.update({'exact_primal_dual':True,'unary_atoms':len(ones),'unary_mass':str(-objp),'certificate_atoms':atoms,'dual_sparse':{hex(x):str(v) for x,v in zip(coords,du) if v},'dual_const':str(dc),'new_pin_equations':[{'normal':hex(v),'required':z} for v,z,t in ones]})
 try:
  for v,z,t in ones:add(v,z)
 except ValueError:out['exact_NO_inconsistent_required_pins']=True;out['gain']=len(pins)-out['pins_before'];out['seconds']=time.monotonic()-start;records.append(out);print(json.dumps({k:v for k,v in out.items() if k not in ('certificate_atoms','dual_sparse','new_pin_equations')}),flush=True);break
 out['gain']=len(pins)-out['pins_before'];out['rank_after']=448-len(pins);out['seconds']=time.monotonic()-start;records.append(out);print(json.dumps({k:v for k,v in out.items() if k not in ('certificate_atoms','dual_sparse','new_pin_equations')}),flush=True)
 open(sys.argv[4],'w').write(json.dumps({'scope':'full raw odd chart complete rank independently checked; iterative actual rank2 exact unary LP and necessary pins only, no target used','raw_sha256':hashlib.sha256(raw).hexdigest(),'alias_sha256':hashlib.sha256(open(sys.argv[2],'rb').read()).hexdigest(),'dict_sha256':hashlib.sha256(bb).hexdigest(),'records':records,'pins':[{'normal':hex(v),'required':z} for v,z in pins.values()]},indent=2)+'\n')
 if not out['gain']:break
