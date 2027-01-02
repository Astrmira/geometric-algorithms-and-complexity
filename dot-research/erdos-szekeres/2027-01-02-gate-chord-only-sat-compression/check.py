from itertools import combinations,product
from build import T,TM,MASKS,B,cr,ordered_pair,between,pair_joint_table
from pathlib import Path
import json,sys
P=Path(__file__).resolve().parent
H=list(combinations(range(6),2));S=[[cr(h[a],h[b])for a,b in H]for _,_,h in T];A=[k for k in range(15)if len({z[k]for z in S})>1];assert len(A)==9
D=set(tuple(z[k]for k in A)for z in S);V=set();n=0
for X in product((-1,1),repeat=9):
 Z=S[0].copy()
 for k,x in zip(A,X):Z[k]=x
 def q(a,b):return (1 if a<b else-1)*Z[H.index(tuple(sorted((a,b))))]
 ok=True
 for a in range(6):
  U=[q(a,(a+k)%6)for k in range(1,6)]
  ok=ok and U[0]==1 and U[-1]==-1 and all(x>=y for x,y in zip(U,U[1:]))
 if ok:V.add(X)
 n+=1
assert D==V and len(V)==26
J=pair_joint_table();K=set();p=0;local=0
for u in range(26):
 def q(a,b):return (1 if a<b else-1)*S[u][H.index(tuple(sorted((a,b))))]
 for t,(a,b)in enumerate(MASKS):assert (q(a,(b+1)%6)<0 and q(a+1,b)>0)==(t in TM[u]);p+=1
for u,w in product(range(26),repeat=2):
 for t,(a,b)in enumerate(MASKS):
  ok=t in TM[u]&TM[w]
  for k,(a,b)in enumerate(H):
   x,y=S[u][k],S[w][k]
   if x==y:continue
   ha,hb=bool(B[t]>>a&1),bool(B[t]>>b&1)
   ok=ok and ((not ha and hb)if x<y else(ha and not hb))
  if ok:K.add((u,w,t))
  local+=1
assert K==J and len(K)==712
M=lambda t:(MASKS[t][0]>=1,MASKS[t][0]>=2,MASKS[t][1]>=4,MASKS[t][1]>=5)
c=0;pass_=0
for a,b,d,s in product(range(7),range(7),range(7),(-1,1)):
 old=ordered_pair(MASKS[a],MASKS[b])and between(MASKS[a],MASKS[d],MASKS[b]);
 if MASKS[a]!=MASKS[b]:old=old and s==(1 if MASKS[a]<MASKS[b]else-1)
 elif MASKS[a][1]-MASKS[a][0]!=3:old=old and s==(1 if MASKS[a][1]-MASKS[a][0]==4 else-1)
 new=all(x<=z<=y if s==1 else x>=z>=y for x,y,z in zip(M(a),M(b),M(d)))
 if a==b and MASKS[a][1]-MASKS[a][0]!=3:new=new and s==(1 if MASKS[a][1]-MASKS[a][0]==4 else-1)
 assert old==new;c+=1;pass_+=new
for S0 in product((-1,1),repeat=4):
 assert (sum(x!=y for x,y in zip(S0,S0[1:]))<=1)==(not any(x==z!=y for x,y,z in combinations(S0,3)))
R={'chord_bits':len(A),'domain_candidates':n,'types':len(V),'single_mask_permissions':p,'pair_checks':local,'compatible_pairs':len(K),'triple_checks':c,'allowed_triple_packets':pass_,'signotope_packets':16}
f=P/'result.json'
if '--make'in sys.argv:f.write_text(json.dumps(R,separators=(',',':'))+'\n')
else:assert json.loads(f.read_text())==R
print('MATCH exact chord domain, 712 pair relation, all threshold triple predicates, and signotope subpacket equivalence',R)
