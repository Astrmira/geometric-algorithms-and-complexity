"""Directional old-star exclusion for actual maximal deletion simplices."""
import sys,json,itertools,collections,hashlib,gzip,base64
from pathlib import Path
from fractions import Fraction as Fr
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';sys.path.insert(0,str(D))
from codim import truth_witnesses,lower_cells,solve
from core import mask,dot,det
C=itertools.combinations
def calc(P,name):
 n=len(P);d=len(P[0]);Q=set(range(n));truth,_,sc=truth_witnesses(P);cells=set(lower_cells(P));st=collections.Counter();records=[]
 fam=collections.defaultdict(list)
 for k in range(2,d+2):
  for U in C(range(n),k):
   t=mask(U)
   if truth[t]or not all(truth[mask(V)]for l in range(k)for V in C(U,l)):continue
   for a in Q-set(U):
    if truth[t|(1<<a)]:fam[a].append(U)
 for a in range(n):
  after=lambda U: bool(truth[mask(U)]or truth[mask(U)|(1<<a)])
  AL=sorted(Q-{a});Dcells={tuple(AL[i]for i in J)for J in lower_cells([P[j]for j in AL])}
  new=Dcells-{J for J in cells if a not in J}
  rep=[set(U)for U in fam[a]];m=[U for U in fam[a]if len(U)==2]
  for p,q in C(m,2):
   if set(p)&set(q)or d!=3:continue
   U=tuple(sorted(p+q))
   if all(after(V)for l in range(1,4)for V in C(U,l)):
    assert after(U) and U in new;st['simplified_matching_adjacencies']+=1
   else:st['proper_test_failed_disjoint_pair_unions']+=1
  for T in C(AL,d+1):
   if not all(after(U)for l in range(d+1)for U in C(T,l)):continue
   s=after(T);assert s==(T in Dcells);st['proper_true_maximal_targets']+=1
   R=[U for U in rep if U<set(T)];K=set.intersection(set(T),*R)
   A=[[1,*P[i]]for i in T];AT=[list(x)for x in zip(*A)];b=solve(AT,[1,*P[a]]);assert all(b)
   covered={i for i in T if i not in K or tuple(sorted([a]+[j for j in T if j!=i]))in cells}
   L=set()
   for i in T:
    Ft=tuple(j for j in T if j!=i);A0=tuple(sorted(Ft+(a,)))
    g0=any(not truth[mask(W)]for z in range(len(Ft)+1)for W in C(Ft,z));g1=all(truth[mask(W)]for z in range(len(A0)+1)for W in C(A0,z))
    assert g0==(i not in K) and g1==(A0 in cells)
    if g0 or g1:L.add(i)
    st['literal_low_order_facet_predicates']+=1
   assert L==covered
   assert (covered==set(T))==(T in new)
   assert (all(i in covered for l,i in enumerate(T)if b[l]>0))==(T in new)
   st['exact_new_deletion_cell_facet_iff']+=1
   if not K:
    assert s and T in new;st['empty_intersection_forces_full_cell']+=1
   if all(i in covered for l,i in enumerate(T)if b[l]>0):
    assert s;st['positive_exit_facet_coverage_forces_cell']+=1
    if K:st['strict_directional_coverage_beyond_empty_intersection']+=1
   if s:
    if R:assert T in new;st['actual_new_full_cell_with_repair_faces']+=1
    if T in new and not R:st['new_full_cell_no_proper_repair_face']+=1
    continue
   assert K
   W=[]
   for w in Q-set(T)-{a}:
    q=solve(AT,[1,*P[w]]);assert all(q)
    if min(q)<=0:continue
    ratios=[x/y for x,y in zip(b,q)];z=max(ratios);assert z>1 and ratios.count(z)==1;i=ratios.index(z);k=T[i]
    slope=z/(z-1);v=[x+slope*(y-x)for x,y in zip(b,q)];assert v[i]==0 and all(r>0 for l,r in enumerate(v)if l!=i)
    assert k in K and k not in covered and b[i]>0
    W.append(dict(w=w,exit_label=k,exit_barycentric=list(map(str,v)),ratio=str(z)))
    st['interior_guards_exit_labels']+=1
    if R:st['nonvacuous_guard_exit_labels']+=1
   assert W;st['actual_missing_maximal_targets_on_deletion']+=1
   if R:
    st['nonvacuous_missing_targets']+=1;records.append(dict(core=a,T=T,K=sorted(K),repairs=sorted([sorted(U)for U in R]),exits=W))
 st['full_masks']=len(truth);st['score_signs']=sc
 return dict(name=name,stats=dict(st),directional_controls=records)
def main():
 b=json.load(open(D/'banks.json'));p=json.load(open(D/'codim-replay.json'))['controls'];b.extend(dict(name=x['result']['name'],P=x['physical'])for x in p if x['v']==6)
 # Four small stocks with true nontrivial boundary hull stars.
 B=[[[40,-50,-41],[-42,-21,-8],[-9,35,-26],[19,-5,32],[36,-48,-35],[3,48,19],[-20,30,23],[26,-14,33]],[[33,39,41],[-22,-34,25],[-17,-21,-27],[-15,44,-44],[-35,37,44],[-44,26,24],[-16,-40,45],[-28,45,8],[-12,-5,-49]],[[13,43,-12],[35,-34,44],[-7,7,-29],[-3,39,-17],[-30,48,-50],[35,23,27],[-17,-4,41],[27,46,-26],[26,-31,10],[-39,15,-16]],[[-24,3,-12],[-20,-23,-45],[-17,-42,-3],[33,28,-7],[-40,-21,-5],[-40,4,48],[-12,28,44],[-6,-33,7],[50,25,-36],[-41,-29,16]]]
 b.extend(dict(name='hull_star_'+str(i),P=p)for i,p in enumerate(B))
 B2=[[[-55,-55,-42],[55,-96,65],[-17,-60,56],[66,65,-1],[-59,5,93],[-45,-34,-19],[78,-60,71],[99,7,-23],[56,95,-32],[33,-40,-89]],[[-25,-7,69],[-52,-66,-62],[-68,-18,-86],[71,-83,98],[77,-94,15],[-97,38,27],[23,-34,-75],[-64,17,62],[37,9,32],[70,-70,70],[-22,48,-63]],[[35,36,-56],[67,-92,-49],[-52,-79,32],[96,-78,-94],[46,71,32],[-75,58,13],[-92,-99,-42],[-100,-59,-99],[53,-78,-27]],[[26,-79,-46],[10,25,66],[30,-7,35],[48,-58,48],[81,-7,70],[-16,-74,-37],[-80,-21,47],[20,70,80],[98,10,-45],[38,-80,53]],[[-77,-44,60],[36,-92,19],[-46,3,-57],[54,79,-75],[50,-7,100],[-75,-11,-53],[33,0,11],[71,60,26],[66,61,60],[79,-94,-68],[-44,-98,35]],[[-54,46,-76],[-35,12,94],[8,36,-82],[63,57,72],[-40,-83,-91],[-98,94,-84],[-12,3,-28],[-64,51,-68],[-92,-17,-74]],[[-38,69,-90],[86,-9,-67],[-37,54,20],[-7,-56,87],[47,-14,55],[54,66,55],[-49,94,-49],[67,20,76],[-23,17,-28],[-77,53,95]],[[-17,-88,-99],[97,-2,92],[20,36,11],[77,11,-87],[63,-91,-10],[-42,-15,79],[-94,-65,-92],[92,-41,21],[49,-89,-75],[57,51,26],[-27,90,-98]]]
 b.extend(dict(name='maximal_ear_'+str(i),P=p)for i,p in enumerate(B2))

 for d in range(2,7):
  b.append(dict(name='simplex_inside_'+str(d),P=[[0]*d]+[[3*int(i==j)for i in range(d)]for j in range(d)]+[[-3]*d]))
 A=collections.Counter();O=[]
 for x in b:
  z=calc(x['P'],x['name']);A.update(z['stats']);O.append(z);print(z['name'],z['stats'],flush=True)
 s=json.dumps(dict(total=dict(A),stocks=O),sort_keys=True,separators=(',',':'))+'\n';print('TOTAL',dict(A));print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest());print('GZ',base64.b64encode(gzip.compress(s.encode(),mtime=0)).decode())
if __name__=='__main__':main()
