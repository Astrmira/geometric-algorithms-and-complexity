"""Restrict the verified older 17-label abstract 29-sign witness to its physical-only signs."""
import sys,json,itertools,collections,hashlib
from pathlib import Path
D=Path(sys.argv[1]);sys.path.insert(0,str(D))
from core import dot,det,mask
from codim import truth_witnesses
C=itertools.combinations
P=json.load(open(D/'banks.json'))[0]['P'];old=json.load(open(sys.argv[2]));W=json.load(open(sys.argv[3]));n=len(P);assert n==16
j16=list(C(range(16),5));j17=list(C(range(17),5));idx={J:i for i,J in enumerate(j16)}
def sg(X):
 A=[[1,*p,dot(p,p)]for p in X];q=[det([A[i]for i in J])for J in j16];assert all(q);return [a>0 for a in q]
base=sg(P);assert base==sg(old)
D0=[j17[i]for i in W['D']];assert len(D0)==len(set(D0))==29 and all(16 not in J for J in D0)
D1={idx[J]for J in D0};v=[s^(i in D1)for i,s in enumerate(base)]
def sign(J):
 return v[idx[tuple(sorted(J))]]^bool(sum(J[i]>J[j]for i in range(len(J))for j in range(i+1,len(J)))%2)
st=collections.Counter()
for B in C(range(16),3):
 for a,b,c,d in C([i for i in range(16)if i not in B],4):
  x=[sign(B+(a,b))==sign(B+(c,d)),sign(B+(a,c))!=sign(B+(b,d)),sign(B+(a,d))==sign(B+(b,c))]
  assert len(set(x))>1;st['actual_rank5_sign_relations_checked']+=1
A=set()
for J in C(range(16),6):
 s=[v[idx[J[:i]+J[i+1:]]]^bool(i&1)for i in range(6)];a=tuple(j for j,x in zip(J,s)if x);b=tuple(j for j,x in zip(J,s)if not x);assert min(len(a),len(b))>=2;st['convex_extremity_circuit_partitions']+=1
 for H,L in ((a,b),(b,a)):
  if len(H)>3:continue
  for V in C(sorted(set(range(16))-set(J)),3-len(H)):A.add(mask(H+V))
T={mask(J)for J in C(range(16),3)}-A;tr,_,sc=truth_witnesses(P);O={mask(J)for J in C(range(16),3)if tr[mask(J)]};U=(1<<16)-1;assert O=={mask(J)for J in C(range(16),3)if tr[mask(J)]or tr[U^mask(J)]}
def fs(X):return [J for J in C(range(16),5)if not any(mask(S)in X for S in C(J,3))]
F0=fs(O);F1=fs(T);assert len(F0)==7 and not(set(F0)&set(F1))and all(t in T for t in W['targets'])
st.update(dict(old_cap_true_triples=len(O),abstract_cap_true_triples=len(T),gains=len(T-O),losses=len(O-T),old_safe_fives=len(F0),new_safe_fives=len(F1),total_original_lift_minors=len(j16),physical_minor_flips=len(D1),ordinary_score_checks=sc))
r=dict(stats=dict(st),original17_witness=W,physical_only_changed_minor_ids=sorted(D1),physical_only_changed_labels=sorted(D0),new_abstract_cap_true_masks=sorted(T),old_fives=F0,new_fives=F1);q=json.dumps(r,sort_keys=True,separators=(',',':'))+'\n';print('TOTAL',dict(st));print('SIZE',len(q),'SHA',hashlib.sha256(q.encode()).hexdigest());print('EVIDENCE',q,end='')
