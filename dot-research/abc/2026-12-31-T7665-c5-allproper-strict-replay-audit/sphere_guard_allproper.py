"""Cross-dimensional repair compatibility, ordinary physical GP stocks; all traces and guards independent."""
import sys,itertools,collections,json,hashlib
from pathlib import Path
from fractions import Fraction as F
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';sys.path.insert(0,str(D))
from codim import lower_cells,truth_witnesses,solve
from core import dot,mask,det
C=itertools.combinations
choose2=lambda x:x*(x-1)//2
def sign(a):return (a>0)-(a<0)
def calc(P,name):
 n=len(P);d=len(P[0]);U=set(range(n));M=(1<<n)-1;cells=lower_cells(P);truth,_,sc=truth_witnesses(P)
 st=collections.Counter();minimal={};guards={};faces=collections.defaultdict(set)
 for J in C(range(n),d+2):
  A=[[1,*P[i]]for i in J];a=[(-1)**j*det(A[:j]+A[j+1:])for j in range(d+2)];gap=sum(x*dot(P[i],P[i])for x,i in zip(a,J));assert all(a) and gap
  T=tuple(i for i,z in zip(J,a)if z*gap>0);W=tuple(i for i,z in zip(J,a)if z*gap<0);guards.setdefault(T,set()).add(W);st['physical_circuits']+=1
 bad=bytearray(1<<n)
 for T,G in guards.items():
  for R in G:
   rem=M^(mask(T)|mask(R));a=rem
   while True:
    bad[mask(T)|a]=1
    if not a:break
    a=(a-1)&rem
 assert all(bool(a)!=truth[i]for i,a in enumerate(bad))
 for l in range(2,d+2):
  for T in C(range(n),l):
   t=mask(T)
   if truth[t]or not all(truth[mask(S)]for l in range(len(T))for S in C(T,l)):continue
   R=tuple(i for i in range(n)if i not in T and truth[t|(1<<i)])
   assert set(R)==set.intersection(*(set(z)for z in guards[T]))
   if R:minimal[T]=R
 st['all_target_masks']=len(truth);st['score_signs']=sc;st['minimal_with_repairs']=len(minimal)
 # All repaired sizes for every nonempty shared core, plus direct exact boundary facets.
 cs=collections.defaultdict(list)
 for T,R in minimal.items():
  for q in range(1,len(R)+1):
   for C0 in C(R,q):cs[C0].append(T)
 hull={J for J,nc in collections.Counter(t for S in cells for t in C(S,d)).items()if nc==1}
 out=[]
 for R,Fam in cs.items():
  r=len(R);k=d-r+1
  V={i for J in cells if set(R)<=set(J)for i in J if i not in R}
  H={i for J in hull if set(R)<=set(J)for i in J if i not in R}
  assert all(set(T)<=V for T in Fam)
  split=[T for T in Fam if len(T)==k];pairs=[T for T in Fam if len(T)==2]
  if k>=2:st['joint_cores']+=1
  Cores={}
  # Every minimal absent split T with this R exposes an actual complete sphere of R+T.
  for T in split:
   J=R+T;A=solve([[1,*P[j]]for j in J],[dot(P[j],P[j])for j in J])
   score={i:dot(A,[1,*p])-dot(p,p)for i,p in enumerate(P)}
   assert {i for i,s in score.items()if not s}==set(J)
   In={i for i,s in score.items()if s>0};Out=U-set(J)-In
   assert In and (In&V) and ((Out&V) or H)
   assert guards[T]=={tuple(sorted(R+(i,)))for i in In}
   st['split_sphere_guard_iff']+=1;st['exact_sphere_outside_signs']+=n-len(J);st['sphere_guards']+=len(In)
   sj=det([[1,*P[j]]for j in J]);assert sj;L=[[1,*P[j],dot(P[j],P[j])]for j in J]
   signs={i:det(L+[[1,*P[i],dot(P[i],P[i])]])for i in U-set(J)}
   assert all(sign(signs[i])*sign(sj)==-sign(score[i])for i in signs)
   st['independent_lifted_determinant_signs']+=len(signs)
   for S in Fam:
    if S==T:continue
    assert len({sign(signs[i])for i in S if i not in T})<=1
    assert not(set(S)&In and set(S)&Out)
    st['cross_size_sphere_noncrossing']+=1
    if len(S)!=len(T):st['different_size_noncrossing']+=1
   if len(minimal[T])==r:
    assert len(In)>=2;st['multiple_guards_parallel_class']+=1
   else:
    assert len(In)==1 and set(minimal[T])==set(R)|In;st['maximal_guard_unique']+=1
    b=next(iter(In))
    assert all(b not in S for S in Fam);st['all_size_maximal_ear_checks']+=len(Fam)
   Cores[T]=[sorted(In&V),sorted(Out&V)]
  if d!=3 or r!=1:continue
  st['3D_vertex_links']+=1;t=len(split);m=len(pairs);v=len(V);h=len(H);B=v-4-t+bool(H);assert B>=0
  if h:
   lim=choose2(B+1) - (v-h-t if h>=4 or not t else 0)
  else:lim=choose2(B+1)
  # Original unconstrained pair cap ignoring common repair triangle splits.
  orig=choose2(v-3+bool(H))-(v-h if h else 0)
  assert 0<=m<=lim and m<=orig
  best=min(lim,orig)
  st.update(dict(actual_repair_pairs=m,actual_repair_triples=t,unconditioned_pair_cap=orig,coupled_pair_cap=best,cap_improvement=orig-best,coupled_strictly_improved=int(best<orig),coupled_equality=int(best==m)))
  for T,(vin,vout) in Cores.items():
   if len(minimal[T])!=2:continue
   b=next(i for i in minimal[T]if i!=R[0]);assert vin==[b]
   assert all(b not in p for p in pairs);st['maximal_triple_ear_isolation']+=1
  # Exact final cells (true sphere sign cuts, no surrogate triangulation)
  final=[set(V)|({-1}if H else set())]
  for T,(neg,pos) in Cores.items():
   L=set(neg);A=set(pos)|({-1}if H else set());B0=set(T)
   assert L|A|B0==set(V)|({-1}if H else set())
   ids=[i for i,Q in enumerate(final)if Q&L and Q&A];assert len(ids)==1
   Q=final.pop(ids[0]);assert B0<=Q
   final.extend([Q&(L|B0),Q&(A|B0)]);assert all(len(Q)>=4 for Q in final)
  assert sum(len(Q)-4 for Q in final)==v-4-t+bool(H)
  E={e for J in cells if set(R)<=set(J)for e in C(tuple(i for i in J if i not in R),2)}
  possible={e for Q in final for e in C(sorted(Q-{-1}),2)if e not in E}
  exact=sum(choose2(len(Q)-3)for Q in final)-(len(next(Q for Q in final if -1 in Q))-1-h if H else 0)
  assert exact==len(possible) and set(pairs)<=possible and m<=exact<=best
  st.update(dict(actual_sign_cell_cap=exact,cell_extra_improvement=best-exact,sign_cell_equality=int(exact==m),true_split_cells=len(final)))
  if split:
   out.append(dict(core=R[0],h=h,v=v,m=m,t=t,original_pair_cap=orig,new_cap=best,exact_cell_cap=exact,final_cells=[sorted(Q)for Q in final],split_spheres=[dict(T=T,inside=vin,outside=vout)for T,(vin,vout)in Cores.items()]))
 return dict(name=name,d=d,n=n,stats=dict(st),links=out)
def main():
 b=json.load(open(D/'banks.json'));p=json.load(open(D/'codim-replay.json'))['controls'];b.extend(dict(name=x['result']['name'],P=x['physical'])for x in p if x['v']==6)
 # Four small stocks with true nontrivial boundary hull stars.
 B=[[[40,-50,-41],[-42,-21,-8],[-9,35,-26],[19,-5,32],[36,-48,-35],[3,48,19],[-20,30,23],[26,-14,33]],[[33,39,41],[-22,-34,25],[-17,-21,-27],[-15,44,-44],[-35,37,44],[-44,26,24],[-16,-40,45],[-28,45,8],[-12,-5,-49]],[[13,43,-12],[35,-34,44],[-7,7,-29],[-3,39,-17],[-30,48,-50],[35,23,27],[-17,-4,41],[27,46,-26],[26,-31,10],[-39,15,-16]],[[-24,3,-12],[-20,-23,-45],[-17,-42,-3],[33,28,-7],[-40,-21,-5],[-40,4,48],[-12,28,44],[-6,-33,7],[50,25,-36],[-41,-29,16]]]
 b.extend(dict(name='hull_star_'+str(i),P=p)for i,p in enumerate(B))
 B2=[[[-55,-55,-42],[55,-96,65],[-17,-60,56],[66,65,-1],[-59,5,93],[-45,-34,-19],[78,-60,71],[99,7,-23],[56,95,-32],[33,-40,-89]],[[-25,-7,69],[-52,-66,-62],[-68,-18,-86],[71,-83,98],[77,-94,15],[-97,38,27],[23,-34,-75],[-64,17,62],[37,9,32],[70,-70,70],[-22,48,-63]],[[35,36,-56],[67,-92,-49],[-52,-79,32],[96,-78,-94],[46,71,32],[-75,58,13],[-92,-99,-42],[-100,-59,-99],[53,-78,-27]],[[26,-79,-46],[10,25,66],[30,-7,35],[48,-58,48],[81,-7,70],[-16,-74,-37],[-80,-21,47],[20,70,80],[98,10,-45],[38,-80,53]],[[-77,-44,60],[36,-92,19],[-46,3,-57],[54,79,-75],[50,-7,100],[-75,-11,-53],[33,0,11],[71,60,26],[66,61,60],[79,-94,-68],[-44,-98,35]],[[-54,46,-76],[-35,12,94],[8,36,-82],[63,57,72],[-40,-83,-91],[-98,94,-84],[-12,3,-28],[-64,51,-68],[-92,-17,-74]],[[-38,69,-90],[86,-9,-67],[-37,54,20],[-7,-56,87],[47,-14,55],[54,66,55],[-49,94,-49],[67,20,76],[-23,17,-28],[-77,53,95]],[[-17,-88,-99],[97,-2,92],[20,36,11],[77,11,-87],[63,-91,-10],[-42,-15,79],[-94,-65,-92],[92,-41,21],[49,-89,-75],[57,51,26],[-27,90,-98]]]
 b.extend(dict(name='maximal_ear_'+str(i),P=p)for i,p in enumerate(B2))
 out=[];st=collections.Counter()
 for z in b:
  x=calc(z['P'],z['name']);out.append(x);st.update(x['stats']);print(x['name'],x['stats'],flush=True)
 Q=json.dumps(dict(total=dict(st),stocks=out),sort_keys=True,separators=(',',':'))+'\n';print('TOTAL',dict(st));print('SIZE',len(Q),'SHA',hashlib.sha256(Q.encode()).hexdigest());print('EVIDENCE',Q,end='')
if __name__=='__main__':main()
