"""Exact physical new critical15 witness from main7 fixed core deleting labels6,9."""
import itertools as I,json
from pathlib import Path
from fractions import Fraction as F
from core import catalogue,dot,mask,det
from circuits import verify
D=Path(__file__).parent
C=I.combinations
def bank(P,name):
 T,ch,W=catalogue([[F(x)for x in p]for p in P]);n=len(P);Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]]
 minors=0
 for J in C(range(n+1),5):assert det([Y[i]for i in J]);minors+=1
 Z,nc=verify(Y,lastplus=False);assert set(Z)==T
 S=[mask(J)for J in C(range(n),5)if all(mask(K)not in T for K in C(J,3))]
 R=[mask(J)for J in C(range(n),4)if all(mask(K)not in T for K in C(J,3))]
 print(name,len(T),len(S),len(R),minors,nc,ch,flush=True)
 return dict(name=name,triples=sorted(T),safe5=S,safe4=R,rank5_minors=minors,circuits=nc,strict_score_checks=ch,ball_witnesses=W)
def run():
 X=json.load(open(D/'input.json'));P=X['base'];A=[i for i in range(16)if i not in X['removed']];Q=[P[i]for i in A]+[X['new']];assert len(set(map(tuple,Q)))==15
 R=bank(Q,'new-critical15');assert R['triples']==X['expected_triples'] and not R['safe5'] and R['safe4']
 H=bank(Q[:-1],'fixed-core14');assert not H['safe5']
 V=[]
 for j in X['removed']:
  a=bank([p for i,p in enumerate(P)if i!=j],f'old-delete-{j}');assert a['safe5'];V.append(a)
 (D/'replay.json').write_text(json.dumps(dict(core_labels=A,new=R,core=H,old_controls=V),indent=2,sort_keys=True))
if __name__=='__main__':run()
