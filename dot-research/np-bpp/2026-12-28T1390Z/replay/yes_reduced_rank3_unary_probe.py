import json,glob,collections,sys,time,itertools,hashlib
import numpy as np
from scipy.sparse import csr_matrix
from scipy.optimize import linprog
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
v5={x for U in F3 for x in U if x not in D};F4={U for U in seen if sum(x in D for x in U)==4 and any(x in v5 for x in U)};F5=set(F3)
print(json.dumps({'additional_four_touch_five_panels':len(F4),'total_selected_rank3':len(F3|F4)}),flush=True)
records=[]
for mode in ['rank3_ge5_virtual','touch4']:
 F3=F5 if mode=='rank3_ge5_virtual' else F5|F4
 bank=set((x,) for x in D)|full2
 if mode in ('rank3_ge5_virtual','touch4'):
  bank|=F3
  for U in F3:
   bank.update((x,) for x in U)
   for x,y in itertools.combinations(U,2):bank.add(tuple(sorted((x,y,x^y))))
 coords=sorted(set(C)|{x for U in bank for x in U});ix={x:i for i,x in enumerate(coords)};I=[];J=[];V=[];labels=[]
 for U in sorted(bank,key=lambda u:(len(u),u)):
  span={0:0};basis=[]
  for x in U:
   if x not in span:
    j=len(basis);basis.append(x);span.update({a^x:b|(1<<j) for a,b in list(span.items())})
  assert len(span)==len(U)+1
  for e in range(1<<len(basis)):
   j=len(labels);labels.append((U,e));
   for x in U:I.append(ix[x]);J.append(j);V.append(-1 if (span[x]&e).bit_count()%2 else 1)
 A=csr_matrix((np.array(V,dtype=float),(I,J)),shape=(len(coords),len(labels)));rhs=np.array([C.get(x,0) for x in coords],dtype=float);start=time.monotonic()
 from scipy.sparse import vstack
 obj=np.array([-1.0 if len(z[0])==1 else 0.0 for z in labels]);AA=vstack([A,csr_matrix(np.ones((1,len(labels))))],format='csr');br=np.r_[rhs,const]
 ans=linprog(obj,A_eq=AA,b_eq=br,bounds=(0,None),method='highs',options={'time_limit':90.0});out={'mode':mode,'bank':len(bank),'columns':len(labels),'equations':len(coords),'status':int(ans.status),'seconds':time.monotonic()-start,'message':ans.message}
 if ans.x is not None:
  xx=[F(float(z)).limit_denominator(1000000) for z in ans.x];actual=collections.defaultdict(F);nnz=0;ones=[]
  for j,t in enumerate(xx):
   if t==0:continue
   if t<0:raise ValueError('negative')
   nnz+=1;U,e=labels[j];span={0:0};b=[]
   for x in U:
    if x not in span:
     k=len(b);b.append(x);span.update({a^x:v|(1<<k) for a,v in list(span.items())})
   for x in U:actual[x]+=t*(-1 if (span[x]&e).bit_count()%2 else 1)
   if len(U)==1:ones.append({'label':hex(U[0]),'forbidden':e,'t':str(t)})
  good=all(actual[x]==C.get(x,0) for x in coords);beta=F(const)-sum(xx)
  out.update({'exact_coefficient_recovery':good,'exact_beta_4Q3':str(beta) if good else None,'nnz':nnz,'positive_rank1_atoms':ones if good else [],'float_objective':ans.fun,'maxden':max(t.denominator for t in xx)})
  if good:
   dual=[F(float(v)).limit_denominator(1000000) for v in ans.eqlin.marginals];dd=dual[-1];du=dual[:-1];dual_obj=sum(F(int(b))*v for b,v in zip(rhs,du))+const*dd;prim_obj=-sum(t for t,(U,e) in zip(xx,labels) if len(U)==1)
   ok=True
   for j,(U,e) in enumerate(labels):
    sp={0:0};bb=[]
    for x in U:
     if x not in sp:k=len(bb);bb.append(x);sp.update({a^x:v|(1<<k) for a,v in list(sp.items())})
    lhs=dd+sum(du[ix[x]]*(-1 if (sp[x]&e).bit_count()%2 else 1) for x in U);ok&=lhs<=(-1 if len(U)==1 else 0)
   out['exact_dual_verified']=bool(ok and dual_obj==prim_obj);out['exact_dual_obj']=str(dual_obj);out['dual_sparse']={hex(x):str(v) for x,v in zip(coords,du) if v};out['dual_const']=str(dd)
   out['certificate_atoms']=[{'U':[hex(x) for x in labels[j][0]],'phase':labels[j][1],'t':str(t)} for j,t in enumerate(xx) if t]
 records.append(out);print(json.dumps({k:v for k,v in out.items() if k not in ('certificate_atoms','dual_sparse')}),flush=True);Path(sys.argv[5]).write_text(json.dumps({'scope':'actual positive full raw odd chart successively restricted by independently verified 142 necessary pins; paired rank3 >=5 and touching4 unary LP, exact rational coefficient and dual tests; no target used','raw_sha256':hashlib.sha256(raw).hexdigest(),'rank3_hist':dict(hist),'records':records},indent=2)+'\n')
