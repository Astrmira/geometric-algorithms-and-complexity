# Exact all-active-circuit replay for the two alternate score-direction choices.
from fractions import Fraction as F
from pathlib import Path
import json,itertools
from core import mask,dot
from cones import relations,forms,normalized
D=Path(__file__).resolve().parent;S=json.loads((D/'weak_input.json').read_text());P=[[F(x)for x in p]for p in S['P']];Y,R=relations(P);W={int(t):[[F(x)for x in a]for a in ws]for t,ws in S['weak'].items()};print('row circuits',len(R))
A=[]
for I in ((7,9,12),(8,10,12)):
 t=mask(I);w=normalized([sum(normalized(v)[j]for v in W[t])for j in range(5)]);Q=forms(P,Y,R,t,w);A.append((w,Q))
assert A[0][0]==A[1][0];opp=[a for a in A[0][1]if tuple(-x for x in a)in A[1][1]];assert opp;print('canonical opposite forms',len(opp),'same weak score',True)
O={'row_circuits':len(R),'canonical_conflict':{'triples':[[7,9,12],[8,10,12]],'common_weak_score':[str(x)for x in A[0][0]],'opposite_form':list(opp[0])},'controls':[]}
for k in (117,119):
 S=json.loads((D/f'certificate-{k}.json').read_text());assert [[F(x)for x in p]for p in S['base_P']]==P;X=[F(x)for x in S['derivative_coefficients'][:3*len(P)]];out=[];ng=0;mn=None
 for t,w in zip(S['targets'],S['weak_witnesses']):
  w=[F(x)for x in w];C=forms(P,Y,R,t,w);G=[dot(f,X)/sum(abs(x)for x in f)for f in C];assert all(x>0 for x in G);ng+=len(G);g=min(G)if G else None;mn=g if mn is None else min(mn,g)if g is not None else mn
  out.append({'triple':t,'forms_count':len(C),'min_normalized_gap':str(g)if g is not None else None,'forms':[list(f)for f in sorted(C)]})
 print(k,'strict eliminated forms',ng,'min gap',str(mn),float(mn)if mn is not None else None);O['controls'].append({'final_triples':k,'forms_total':ng,'min_normalized_gap':str(mn),'targets':out})
(D/'cones.replay.json').write_text(json.dumps(O,indent=2,sort_keys=True)+'\n')
