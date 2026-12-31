# Exact certificate-only first-order trace completion; no LP or numerical search.
from fractions import Fraction as F
from pathlib import Path
import itertools,json,sys
from core import row,dot,mask,catalogue
from circuits import verify
D=Path(__file__).resolve().parent;C=itertools.combinations
S=json.loads((D/('certificate-'+sys.argv[1]+'.json')).read_text());P=[[F(x)for x in p]for p in S['base_P']];Q=[[F(x)for x in p]for p in S['final_P']];n=len(P);X=[F(x)for x in S['derivative_coefficients']];e=F(S['step']);assert e>0 and len(X)==3*n+5*len(S['targets']);assert Q==[[p[j]+e*X[3*i+j]for j in range(3)]for i,p in enumerate(P)];Y=[[*p,F(1),dot(p,p)]for p in P];T,checks,W=catalogue(P);assert T==set(S['base_triples'])and len(T)==110
H=[I for I in C(range(n),5)if all(mask(J)not in T for J in C(I,3))];assert [list(I)for I in H]==S['base_safe_fives'] and len(H)==18;assert all(any(t&mask(I)==t for t in S['targets'])for I in H)
V=[];derivatives=0;complete=0
for k,(t,w)in enumerate(zip(S['targets'],S['weak_witnesses'])):
 w=[F(x)for x in w];assert any(w)and w[-1]<=0;d=X[3*n+5*k:3*n+5*k+5];v=[a+e*b for a,b in zip(w,d)]
 if not w[-1]:assert d[-1]<0;derivatives+=1
 assert v[-1]<0
 R=[]
 for i,p in enumerate(P):
  s=1 if t>>i&1 else -1;f=dot(w,Y[i]);assert s*f>=0
  if not f:
   r=dot(d,Y[i])+sum((w[j]+2*w[-1]*p[j])*X[3*i+j]for j in range(3));assert s*r>0;derivatives+=1;R.append({'label':i,'signed_derivative':str(s*r)})
  assert s*dot(v,[*Q[i],F(1),dot(Q[i],Q[i])])>0;complete+=1
 center=[u/(-2*v[-1])for u in v[:3]];rad=dot(center,center)+v[3]/(-v[-1]);assert rad>0
 assert all((rad-sum((x-y)**2 for x,y in zip(p,center)))*(1 if t>>i&1 else -1)>0 for i,p in enumerate(Q))
 V.append({'triple':t,'derivatives':R,'actual_center':[str(x)for x in center],'actual_radius2':str(rad)})
T2,checks2,W2=catalogue(Q);assert T<=T2 and set(S['targets'])<=T2 and len(T2)==int(sys.argv[1])
Y2=[row([*p,F(1),dot(p,p)])for p in Q]+[[0,0,0,0,1]];T3,N=verify(Y2,lastplus=False);assert T2==set(T3)
F5=[]
for I in C(range(n),5):F5.append({'five':list(I),'strict_triple':list(next(J for J in C(I,3)if mask(J)in T2))})
O={'base_triples':len(T),'base_safe5':len(H),'base_witness_checks':checks,'targets':V,'strict_derivative_checks':derivatives,'literal_target_score_checks':complete,'final_triples':len(T2),'final_safe5':0,'final_trace_masks':sorted(T2),'final_witness_checks':checks2,'final_signed_circuits':N,'actual_ball_witnesses':W2,'five_cover':F5};print(json.dumps(O,indent=2,sort_keys=True))
