"""Strict proper-subset controls against immediate-facet-only absence."""
import sys,itertools,collections,json,hashlib
from pathlib import Path
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';sys.path.insert(0,str(D))
from codim import truth_witnesses
from core import mask
C=itertools.combinations
def calc(P,name):
 n=len(P);d=len(P[0]);truth,_,sc=truth_witnesses(P);A=collections.Counter();rows=[]
 for k in range(2,d+2):
  for T in C(range(n),k):
   t=mask(T)
   if truth[t]:continue
   A['absent_targets']+=1
   f=all(truth[t^(1<<i)]for i in T)
   full=all(truth[mask(S)]for l in range(k)for S in C(T,l))
   if full:assert f;A['allproper_minimal_absent']+=1
   if f:A['immediate_only_candidates']+=1
   R=[i for i in range(n)if i not in T and truth[t|1<<i]]
   if f and not full:
    # This would matter only if there is at least one repair; retain every instance.
    rows.append(dict(T=T,strict_fail=[S for l in range(k)for S in C(T,l)if not truth[mask(S)]],repairs=R));A['facet_only_false_candidates']+=1
    if R:A['facet_only_false_with_repairs']+=1
   if full and R:A['strict_with_repairs']+=1
   if f and R:A['facet_only_with_repairs']+=1
 A['all_masks']=len(truth);A['score_checks']=sc
 return dict(name=name,stats=dict(A),false_candidates=rows)
def main():
 b=json.load(open(D/'banks.json'));p=json.load(open(D/'codim-replay.json'))['controls'];b.extend(dict(name=x['result']['name'],P=x['physical'])for x in p if x['v']==6)
 # Four small stocks with true nontrivial boundary hull stars.
 B=[[[40,-50,-41],[-42,-21,-8],[-9,35,-26],[19,-5,32],[36,-48,-35],[3,48,19],[-20,30,23],[26,-14,33]],[[33,39,41],[-22,-34,25],[-17,-21,-27],[-15,44,-44],[-35,37,44],[-44,26,24],[-16,-40,45],[-28,45,8],[-12,-5,-49]],[[13,43,-12],[35,-34,44],[-7,7,-29],[-3,39,-17],[-30,48,-50],[35,23,27],[-17,-4,41],[27,46,-26],[26,-31,10],[-39,15,-16]],[[-24,3,-12],[-20,-23,-45],[-17,-42,-3],[33,28,-7],[-40,-21,-5],[-40,4,48],[-12,28,44],[-6,-33,7],[50,25,-36],[-41,-29,16]]]
 b.extend(dict(name='hull_star_'+str(i),P=p)for i,p in enumerate(B))
 B2=[[[-55,-55,-42],[55,-96,65],[-17,-60,56],[66,65,-1],[-59,5,93],[-45,-34,-19],[78,-60,71],[99,7,-23],[56,95,-32],[33,-40,-89]],[[-25,-7,69],[-52,-66,-62],[-68,-18,-86],[71,-83,98],[77,-94,15],[-97,38,27],[23,-34,-75],[-64,17,62],[37,9,32],[70,-70,70],[-22,48,-63]],[[35,36,-56],[67,-92,-49],[-52,-79,32],[96,-78,-94],[46,71,32],[-75,58,13],[-92,-99,-42],[-100,-59,-99],[53,-78,-27]],[[26,-79,-46],[10,25,66],[30,-7,35],[48,-58,48],[81,-7,70],[-16,-74,-37],[-80,-21,47],[20,70,80],[98,10,-45],[38,-80,53]],[[-77,-44,60],[36,-92,19],[-46,3,-57],[54,79,-75],[50,-7,100],[-75,-11,-53],[33,0,11],[71,60,26],[66,61,60],[79,-94,-68],[-44,-98,35]],[[-54,46,-76],[-35,12,94],[8,36,-82],[63,57,72],[-40,-83,-91],[-98,94,-84],[-12,3,-28],[-64,51,-68],[-92,-17,-74]],[[-38,69,-90],[86,-9,-67],[-37,54,20],[-7,-56,87],[47,-14,55],[54,66,55],[-49,94,-49],[67,20,76],[-23,17,-28],[-77,53,95]],[[-17,-88,-99],[97,-2,92],[20,36,11],[77,11,-87],[63,-91,-10],[-42,-15,79],[-94,-65,-92],[92,-41,21],[49,-89,-75],[57,51,26],[-27,90,-98]]]
 b.extend(dict(name='maximal_ear_'+str(i),P=p)for i,p in enumerate(B2))

 A=collections.Counter();O=[]
 for x in b:
  z=calc(x['P'],x['name']);A.update(z['stats']);O.append(z);print(z['name'],z['stats'],flush=True)
 s=json.dumps(dict(total=dict(A),stocks=O),sort_keys=True,separators=(',',':'))+'\n';print('TOTAL',dict(A));print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest());print('EVIDENCE',s,end='')
if __name__=='__main__':main()
