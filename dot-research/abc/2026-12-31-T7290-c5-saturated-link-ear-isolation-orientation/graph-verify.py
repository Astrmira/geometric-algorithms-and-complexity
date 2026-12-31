"""Verify explicitly abstract local graph regression controls; never physical realizations."""
from model import *
from strong import strong
D=Path(__file__).parent
def ecounts(H):
 return [max(sum(e&s==e for e in H)for s in map(m,C(range(16),k)))for k in range(8,16)]
def main():
 U={m(J)for J in C(range(16),2)};out=[]
 for z in json.load(open(D/'graph-input.json')):
  H=set(z['H']);G=U-H;F,T,R,_=check(G,H)
  Q=dict(name=z['name'],missing_pairs=len(H),true_pair_candidates=len(G),weak_local_mandatory=len(F),weak_local_allowed=len(T),e8_through_e15=ecounts(H),K4_5=any(sum(i not in J and all(m((i,j))in H for j in J)for i in range(16))>=5 for J in C(range(16),4)))
  if z['kind']=='path':
   V,W,E=link(G,F,T,m((0,1)));assert {2,3}<=W and not path_possible(V,W,E) and all(any(i in e for e in E)for i in W)
   Q.update(link_vertices=V,mandatory=sorted(W),possible_link_edges=sorted(E),path_rejected=True)
  else:
   A,B=m((0,1)),m((4,5));assert set(R[A])=={4,8,16} and {4,8}<=set(R[B]);Q.update(saturated_pair=A,repair_triangle=R[A],other_missing_pair=B,other_mandatory_repairs=R[B],isolated_rule_rejected=True)
  try:
   G2,F2,T2,R2=strong(H);Q.update(stronger_local_mandatory=len(F2),stronger_local_allowed=len(T2),stronger_local_pass=True)
   if z['kind']=='isolation':assert set(R2[A])=={4,8,16} and {4,8}<=set(R2[B])
  except AssertionError:Q['stronger_local_pass']=False
  if 'caseII-' in z['name']:
   e=Q['e8_through_e15'];assert e[0]<=18 and e[1]<=22 and e[2]<=25 and e[3]<=28 and e[4:6]==[32,37] and e[6]<=42 and e[7]<=48 and not Q['K4_5']
  if 'caseIII-' in z['name']:
   e=Q['e8_through_e15'];assert e[0]<=18 and e[1]<=22 and e[2]<=25 and e[3]<=29 and e[4:6]==[33,37] and e[6]<=42 and e[7]<=48 and not Q['K4_5']
  if z['name']=='strong-local-control':assert Q['stronger_local_pass'] and Q['other_mandatory_repairs']==[4,8]
  print(Q,flush=True);out.append(Q)
 (D/'graph-replay.json').write_text(json.dumps(out,sort_keys=True,separators=(',',':'))+'\n')
if __name__=='__main__':main()
