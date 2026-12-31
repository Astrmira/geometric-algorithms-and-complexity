from pathlib import Path
from fractions import Fraction as F
import itertools,json
from core import dot,row,mask,facets
from glue import strict_bank
from circuits import circuits
D=Path(__file__).resolve().parent
C=itertools.combinations
S=json.loads((D/'input.json').read_text());W=[[F(x)for x in p]for p in S['P']];P=[[F(1),F(0),F(0)],[F(0),F(1),F(0)],[F(0),F(0),F(1)],[F(-1),F(-1),F(-1)]]
def inv(p):
 q=dot(p,p);assert q;return [x/q for x in p]
I=[inv(p)for p in W];R=120000
Q=P+[[R*x for x in p]for p in I];Q2=[[R*x for x in inv(p)]for p in P]+W
assert Q2==[[R*x for x in inv(p)]for p in Q]
H=facets(W,list(range(12)));inner=[i for i,p in enumerate(W)if all(dot(a,p)<b for *a,b in H)];M=max(sum(abs(x)for x in p)for p in W);d={i:min((b-dot(a,W[i]))/(2*sum(abs(x)for x in a))for *a,b in H)for i in inner};B=max(M*M/v+2*M for v in d.values());assert all(dot(p,p)>B*B for p in Q2[:4]);T=set(S['T']);D3=[I for I in C(inner,3)if mask(I)not in T];bank={mask((*J,*(i+4 for i in I)))for I in D3 for J in C(range(4),2)};assert len(bank)==96

def cap_bank(Q):
 Y=[row([*p,F(1),dot(p,p)])for p in Q]+[[0,0,0,0,1]];A=strict_bank(Y,False);N=(1<<16)-1;B={N^t for t in A};T={t for t in A|B if t.bit_count()==3}
 H=circuits(Y);E=1<<16
 def strict(t,plus):
  w=t|(E if plus else 0)
  return not any(((a&w)==a and not(b&w))or((b&w)==b and not(a&w))for a,b in H)
 for I in C(range(16),3):
  t=mask(I);assert (t in T)==(strict(t,False)or strict(t,True))
 safe={mask(I)for I in C(range(16),5)if all(mask(J)not in T for J in C(I,3))};assert bank<=safe
 return A,B,T,safe,len(H)
A,B,T,S1,N1=cap_bank(Q);A2,B2,T2,S2,N2=cap_bank(Q2);assert T==T2 and S1==S2 and A|B==A2|B2
out={'base_inner':inner,'safe3_count':len(D3),'remote_threshold':str(max(M*M/v+2*M for v in d.values())),'R':R,'band_safe_fives':sorted(bank),'ordinary_triples_original':sum(t.bit_count()==3 for t in A),'ordinary_triples_inverted':sum(t.bit_count()==3 for t in A2),'all_cap_triples':len(T),'all_cap_triple_masks':sorted(T),'all_cap_safe_fives':len(S1),'all_cap_safe_masks':sorted(S1),'all_generalized_masks_count':len(A|B),'truth_circuits':[N1,N2]}
print(json.dumps(out,indent=2,sort_keys=True))
