# Exact strong interior-core remote insertion obstruction, checked on the literal sharp twelve-core.
from fractions import Fraction as F
from pathlib import Path
import itertools,json
from core import facets,dot,mask,catalogue,det,row
D=Path(__file__).resolve().parent
S=json.loads((D/'input.json').read_text());P=[[F(x)for x in p]for p in S['P']];n=len(P)
H=facets(P,list(range(n)));outer=[i for i,p in enumerate(P)if any(dot(a,p)==b for *a,b in H)];inner=[i for i in range(n)if i not in outer];assert len(inner)==6 and len(outer)==6
T,_,_=catalogue(P);assert T==set(S['T']);affine_zero=sum(det([row([*P[i],F(1)])for i in I])==0 for I in itertools.combinations(range(n),4))
D3=[I for I in itertools.combinations(inner,3)if mask(I)not in T];assert len(D3)==16
D4=[I for I in itertools.combinations(inner,4)if all(mask(J)not in T for J in itertools.combinations(I,3))]
M=max(sum(abs(x)for x in p)for p in P);delta={i:min((b-dot(a,P[i]))/(2*sum(abs(x)for x in a))for *a,b in H)for i in inner}
assert all(v>0 for v in delta.values())
for i in inner:
 assert all(b-dot(a,P[i])>delta[i]*sum(abs(x)for x in a)for *a,b in H)
R0=max(M*M/d+2*M for d in delta.values());R1=min(max(M*M/delta[i]+2*M for i in I)for I in D3)
thresholds=[(I,max(M*M/delta[i]+2*M for i in I))for I in D3]
S4=json.loads((D/'core.replay.json').read_text());assert len(S4['robust_safe4'])==13
Q=F(S4['radial_uniform_threshold_exact']);R=max(R0,Q);assert R<55157
# All far point pairs yield 16 distinct five-subsets, and all far singletons yield 13 distinct five-subsets (disjoint types).
N=12;Y=range(N,N+4);robust=[tuple(x)for x in S4['robust_safe4']];bank={mask((*I,*J))for I in D3 for J in itertools.combinations(Y,2)}|{mask((*I,h))for I in robust for h in Y};assert len(bank)==148
# Concrete arbitrary non-tetrahedral remote placement: all four far points same positive-x half-space, not radially enclosing core.
Ycoords=[[F(60000+3*j),F(7*j*j-11),F(17*j+1)]for j in range(4)]
assert all(sum(x*x for x in p)>R*R for p in Ycoords);U,tests,_=catalogue(P+Ycoords);safe={mask(I)for I in itertools.combinations(range(16),5)if all(mask(J)not in U for J in itertools.combinations(I,3))};assert bank<=safe
O={'affine_zero_minors':affine_zero,'outer':outer,'inner':inner,'all_inner_safe3':[list(I)for I in D3],'all_inner_safe4_count':len(D4),'delta_by_inner':{str(i):str(d)for i,d in delta.items()},'threshold_all_safe3_exact':str(R0),'threshold_all_safe3_float':float(R0),'threshold_best_safe3_exact':str(R1),'threshold_best_safe3_float':float(R1),'all_five_bank_count':len(bank),'all_five_bank':sorted(bank),'actual_far_coordinates':[[str(x)for x in p]for p in Ycoords],'actual_triples':len(U),'actual_safe_fives':len(safe),'actual_score_checks':tests}
print(json.dumps(O,indent=2,sort_keys=True))
