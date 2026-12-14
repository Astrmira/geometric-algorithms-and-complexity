from fractions import Fraction as F
from itertools import permutations,product
from pathlib import Path
import json,math,sys,hashlib
Z=json.loads(Path('SITES.json').read_text())
D=int(Z['D']); P=[[F(int(y),D)for y in x]for x in Z['P']]
R=json.loads(Path('BLOCKERS.json').read_text())
F0=Path(sys.argv[1] if len(sys.argv)>1 else '../c7-550-full-both/FAST.jsonl').read_bytes()
assert hashlib.sha256(F0).hexdigest()==R['reference_fast_sha256']
prior=json.loads(F0.splitlines()[-1])
negative={tuple(x['targets']) for x in prior['negative']}
positive={tuple(x['targets']) for x in prior['positives']}
W=list(product(range(3),repeat=3))
traces=set()
for A0,B0,l,r in product(W,W,range(2),range(2)):
 A=(0,)+A0+(0,);B=(l,)+B0+(r,)
 T=tuple(27*h+W.index((A[1:h+1]+B[h+1:4])[:3]) for h in range(5) if A[h]==B[h])
 if len(T)==3:traces.add(T)
endpoint={t for t in traces if t[0]<27 and t[2]>=108}
assert len(traces)==621 and len(endpoint)==324 and len(positive)==226 and len(negative)==71
assert traces==negative|positive|endpoint
assert len(R["traces"])==71 and {tuple(r["target"]) for r in R["traces"]}==negative
perm=list(permutations(range(3)))
cap=F(1,2**60)
def det(A):
 return sum((-1)**sum(p[i]>p[j]for i in range(3)for j in range(i+1,3))*math.prod(A[i][p[i]]for i in range(3))for p in perm)
def calc(I,ss):
 assert len(ss)==5 and len(set(ss))==5 and min(ss)>=0 and max(ss)<135 and 0<len(I.intersection(ss))<5
 K=[[P[i][j]-P[ss[0]][j] for j in range(3)] for i in ss]
 cc=[];berr=[]
 for i in range(5):
  C=K[:i]+K[i+1:]
  A=[[u-v for u,v in zip(r,C[0])]for r in C[1:]]
  cc.append((-1)**i*det(A))
  minors=[abs(A[i][j]*A[k][l]-A[i][l]*A[k][j]) for i in range(3) for k in range(i+1,3) for j in range(3) for l in range(j+1,3)]
  berr.append(2*sum(minors)+8*cap*sum(abs(x) for a in A for x in a)+48*cap**2)
 if min((x if j in I else -x) for j,x in zip(ss,cc))<=0:cc=[-x for x in cc]
 assert sum(cc)==0 and all(sum(c*k[d]for c,k in zip(cc,K))==0 for d in range(3))
 if min((x if j in I else -x) for j,x in zip(ss,cc))<=0:return
 norm=[sum(a*a for a in k)for k in K]
 L=sum(c*d for c,d in zip(cc,norm))
 if L<=0:return
 B=sum(b*sum((abs(x)+1)**2 for x in k)+abs(c)*sum(2*abs(x)+1 for x in k)for b,c,k in zip(berr,cc,K))
 return min(cap,L/(2*B),*(abs(c)/(2*b) for c,b in zip(cc,berr) if b))
def confirm():
 big=F(1,2**67);small=F(1,2**98)
 nbig=0;U=set();ns=0;smallonly=[]
 for it in R['traces']:
  T=set(it['target']);views=[]
  for ss in it['supports']:
   rho=calc(T,ss);assert rho is not None and rho>=small
   views.append((rho,set(ss))); ns+=1
  assert views
  if max(rho for rho,_ in views)>=big:nbig+=1
  else:smallonly.append(it['target'])
  U.update(set.intersection(*(s for _,s in views)))
 out=dict(traces=len(R['traces']),supports=ns,blocked_at_2_to_minus67=nbig,blocked_at_2_to_minus98=len(R['traces']),single_large_move_excluded=sorted(set(range(135))-U),not_certified_at_2_to_minus67=smallonly)
 assert nbig==69 and len(U)==98
 print(json.dumps(out,sort_keys=True))
if __name__=='__main__':confirm()
