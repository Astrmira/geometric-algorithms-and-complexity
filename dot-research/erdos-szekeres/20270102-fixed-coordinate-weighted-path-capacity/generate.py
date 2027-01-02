from pathlib import Path
import sys,json
from fractions import Fraction as F
from math import lcm
sys.path.insert(0,'/workspace/scratch/es-oriented-complex-cc')
from graph_complex import R,add,sub,scale,dot,cross,per,det,sg,anchors,center_ok,pos,generic,table,topo
P=Path(__file__).resolve().parent
def feasible(I,E,U):
 O=topo(I,E)
 if O is None:return None
 V={}
 for i in O:
  q=max([F(1)]+[2*V[a]for a,b in E if b==i and a in V])
  V[i]=q
 if any(x>=U for x in V.values()):return None
 # choose inflated factors λ*2 and lower λ so even tightest DAG has strict slack.
 lam=F(101,100);W={}
 for i in O:W[i]=max([lam]+[2*lam*W[a]for a,b in E if b==i and a in W])
 assert all(x<U for x in W.values());return W
def old(C,E,Q,d,eta,U,shift):
 A=anchors(C,E);K=[];lo=F(1,1+U*d);hi=F(1,1+d)
 from math import ceil
 for t,(i,j)in enumerate(E):
  v=sub(C[j],C[i]);D=cross(C[i],C[j]);k=ceil(F(8*abs(D),dot(v,v)))+1;K.append(k)
  if shift:A[t]=add(A[t],scale(per(v),sg(D)*k*d))
 for i,q in enumerate(Q):
  A.extend(pos(C,i,s,eta)for s in q[:2]);A.extend(pos(C,i,s,-eta)for s in q[2:4]);A.extend(pos(C,i,lo,t)for t in q[4:6]);A.extend(pos(C,i,hi,t)for t in q[6:])
 return A,K
def run(m,E,U,name):
 n=8*m+len(E);K={b:feasible([i for i in range(m)if b>>i&1],E,U)for b in range(1<<m)};V={b:x for b,x in K.items()if x is not None};F0={b:x for b,x in V.items()if all((b|1<<i)not in V for i in range(m)if not b>>i&1)}
 print('COMPLEX',name,m,len(E),str(U),len(V),list(F0),flush=True)
 while True:
  C=[(R.randrange(-100,101),R.randrange(-100,101))for i in range(m)]
  if center_ok(C,E):break
 for r in range(1000):
  Q=[[F(a,100)for a in sorted(R.sample(range(200,10000),4))+sorted(R.sample(range(200,10000),4))]for i in range(m)]
  if generic(C,E,Q):break
 else:raise RuntimeError
 for e in range(10,43):
  d=F(1,1<<e);eta=d*d/100;P0,KS=old(C,E,Q,d,eta,U,False);P1,_=old(C,E,Q,d,eta,U,True);A=table(P0)
  if 0 in A.values()or A!=table(P1):continue
  H=[pos(C,i,F(1,1+F(1+U,2)*d),0)for i in range(m)];S=table(P1+H);ok=0 not in S.values();W0=[]
  if not ok:continue
  from itertools import combinations
  for b,Z in F0.items():
   I=sorted(Z);Y=[pos(C,i,F(1,1+Z[i]*d),0)for i in I];B=table(P0+Y);J=list(range(n))+[n+i for i in I]
   if any(s!=S[tuple(J[i]for i in T)]for T,s in B.items()):ok=False;break
   W0.append({'mask':b,'labels':I,'u_factors':[str(Z[i])for i in I],'new':Y})
  if not ok:continue
  M=max(abs(v)for c in C for v in c);Dmin=min(abs(cross(C[i],C[j]))for i,j in E);err=(16*M*M*eta+2*M*M*eta*eta)*(1+U*d)**2/Dmin
  # Uniform path-error propagation < minimum gap between 2^k and U, k=1..m-1.
  gap=min([abs(2**k-U)for k in range(1,m)]);assert gap>0
  if err*(2**m-1)>=d*min(1,gap):continue
  D=lcm(*(F(v).denominator for p in P0+P1+H+[p for q in W0 for p in q['new']]for v in p));sc=lambda X:[[int(v*D)for v in p]for p in X]
  z={'name':name,'m':m,'edges':E,'centers':C,'U':str(U),'parameters':[[str(a)for a in q]for q in Q],'delta':str(d),'eta':str(eta),'anchor_shift':KS,'scale':D,'old0':sc(P0),'old1':sc(P1),'full_new':sc(H),'facets':[{'mask':r['mask'],'labels':r['labels'],'u_factors':r['u_factors'],'new':sc(r['new'])}for r in W0]};(P/f'{name}.json').write_text(json.dumps(z,separators=(',',':'))+'\n');print('FOUND',name,'old',n,'e',e,'faces',len(V),'facets',len(F0),flush=True);return
 raise RuntimeError
if __name__=='__main__':
 run(5,[(0,1),(0,2),(1,3),(2,3),(3,4)],F(3,2),'flag')
 run(5,[(0,1),(1,2),(2,3),(0,4),(4,3)],F(3),'path2')
