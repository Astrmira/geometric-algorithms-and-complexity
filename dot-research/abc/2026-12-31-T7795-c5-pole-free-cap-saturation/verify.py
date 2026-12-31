"""Generalized-cap saturation of hard actual stocks and one strict inversion positive control."""
import sys,itertools,collections,json,math,hashlib
from fractions import Fraction as F
from pathlib import Path
D=Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).parent/'polar';sys.path.insert(0,str(D))
from core import det,dot,mask
from codim import truth_witnesses
C=itertools.combinations
def count(P,name):
 n=len(P);U=(1<<n)-1;A=[[1,*p,dot(p,p)]for p in P]
 ds={J:det([A[i]for i in J])for J in C(range(n),5)};assert all(ds.values())
 B=set();st=collections.Counter()
 for J in C(range(n),6):
  v=[(-1)**i*ds[J[:i]+J[i+1:]]for i in range(6)]
  assert all(v) and all(sum(a*A[j][k]for a,j in zip(v,J))==0 for k in range(5))
  S=tuple(i for i,a in zip(J,v)if a>0);L=tuple(i for i,a in zip(J,v)if a<0);assert min(len(S),len(L))>=2
  for H,W in ((S,L),(L,S)):
   if len(H)>3:continue
   for Q in C(sorted(set(range(n))-set(J)),3-len(H)):B.add(mask(H+Q))
  st['literal_lift_six_circuits']+=1
 A3={mask(J)for J in C(range(n),3)}-B;truth,_,sc=truth_witnesses(P)
 T3={mask(J)for J in C(range(n),3)if truth[mask(J)]}
 cap={mask(J)for J in C(range(n),3)if truth[mask(J)]or truth[U^mask(J)]}
 assert A3==cap and T3<=cap
 F0=[Q for Q in C(range(n),5)if not any(mask(J)in T3 for J in C(Q,3))];F1=[Q for Q in C(range(n),5)if not any(mask(J)in cap for J in C(Q,3))];assert set(F1)<=set(F0)
 st.update(dict(actual_ordinary_triples=len(T3),generalized_cap_triples=len(cap),ordinary_safe_fives=len(F0),pole_free_safe_fives=len(F1),full_ordinary_masks=len(truth),ordinary_score_checks=sc,actual_lift_minors=len(ds)))
 print(name,dict(st),flush=True)
 return dict(name=name,stats=dict(st),extra_generalized=sorted(cap-T3),ordinary_true_masks=sorted(T3),complete_generalized_masks=sorted(cap),ordinary_safe=F0,all_chart_safe=F1)
def main():
 E=json.load(open(sys.argv[2]));B=json.load(open(D/'banks.json'))[:4]
 B.extend(dict(name=name+'-aligned',P=P)for name,P in E['stocks'].items())
 O=[]
 for x in B:
  z=count(x['P'],x['name']);assert not z['extra_generalized'] and z['ordinary_safe']==z['all_chart_safe'];O.append(z)
 # A tetrahedron-hull counterexample to ANY universal ordinary==generalized triple assumption.
 P=[[100,0,0],[0,100,0],[0,0,100],[-100,-100,-100],[-20,-20,-2],[-14,-10,-1],[16,-14,9],[8,20,-1],[14,-12,-18],[16,-4,-4],[18,11,-17]];T=(0,2,8);t=mask(T)
 z=count(P,'strict_nonordinary_generalized_counter');assert t in z['extra_generalized'];O.append(z)
 # q near a physical complement site is strictly within a complementary ordinary ball.
 # Search only for an explicit rational witness; exact masks verify candidate transform.
 inv=None
 for k in range(1,10):
  q=[F(P[1][j])+F(j+1,10**k)for j in range(3)]
  Y=[]
  for p in P:
   x=[F(a)-b for a,b in zip(p,q)];h=dot(x,x);Y.append([a/h for a in x])
  L=math.lcm(*(x.denominator for y in Y for x in y));Q=[[int(x*L)for x in y]for y in Y]
  if not all(det([[1,*Q[i]]for i in J])for J in C(range(len(Q)),4)):continue
  tr,_,_=truth_witnesses(Q)
  if tr[t]:
   z2=count(Q,'actual_inverted_positive_control');assert z['complete_generalized_masks']==z2['complete_generalized_masks']and t in z2['ordinary_true_masks']
   O.append(z2);inv=dict(center=list(map(str,q)),physical=Q,positive_scale=L,admitted_triple=T);break
 assert inv
 u=json.dumps(dict(stocks=O,actual_positive_inversion=inv),sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(u),'SHA',hashlib.sha256(u.encode()).hexdigest());print('EVIDENCE',u,end='')
if __name__=='__main__':main()
