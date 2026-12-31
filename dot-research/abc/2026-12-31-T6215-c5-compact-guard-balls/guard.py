from fractions import Fraction as F
from pathlib import Path
import itertools,math,json,random,sys
from core import dot,sub,cross,row,facets,mask,catalogue,robust_pair
from glue import strict_bank
D=Path(__file__).resolve().parent
C=itertools.combinations

def prim(q):
 a=row(q);g=math.gcd(*a);return tuple(x//g for x in a)if g else tuple(a)
def sq(p):return dot(p,p)

def vertices(Cp,H):
 # Constraints A·center <= b, equivalent to each selected site's distance <= each excluded site's.
 rows=sorted(set(prim([*(2*x for x in sub(h,p)),sq(h)-sq(p)])for p in Cp for h in H))
 O=set();tests=0
 for r,s,t in C(rows,3):
  a,b=r[:3],r[3];u,v=s[:3],s[3];w,z=t[:3],t[3];c1=cross(u,w);den=dot(a,c1)
  if not den:continue
  c2=cross(w,a);c3=cross(a,u);num=[b*x+v*y+z*z0 for x,y,z0 in zip(c1,c2,c3)]
  if den<0:den=-den;num=[-x for x in num]
  tests+=1
  if all(dot(r[:3],num)<=r[3]*den for r in rows):
   g=math.gcd(*num,den);O.add(tuple([x//g for x in num]+[den//g]))
 V=[tuple(F(x,q[-1])for x in q[:3])for q in sorted(O)]
 if not V:return [],None,tests,len(rows)
 a=tuple(sum(q[j]for q in V)/len(V)for j in range(3))
 if not all(dot(r[:3],a)<r[3]for r in rows):return V,None,tests,len(rows)
 return V,a,tests,len(rows)

def guards(Cp,H):
 V,a,tests,rows=vertices(Cp,H)
 if a is None:return [],{'vertices':len(V),'strict_center':None,'tests':tests,'rows':rows}
 A=[(v,max(sq(sub(v,p))for p in Cp))for v in V]
 assert all(sq(sub(a,p))<sq(sub(a,h))for p in Cp for h in H)
 assert all(all(sq(sub(v,p))<=sq(sub(v,h))for p in Cp for h in H)for v,r2 in A)
 return A,{'vertices':len(V),'strict_center':[str(x)for x in a],'tests':tests,'rows':rows}

def inside(y,A):return any(sq(sub(y,v))<r2 for v,r2 in A)
def sqrt_interval(x,D=1000000):
 q=math.isqrt(x.numerator*D*D//x.denominator);return F(q,D),F(q+1,D)
def bounds(A):
 if not A:return F(0),F(0)
 lo=[];hi=[]
 for v,r2 in A:
  a,b=sqrt_interval(F(sq(v)));c,d=sqrt_interval(F(r2));lo.append(a+c);hi.append(b+d)
 return max(lo),max(hi)
def actual_pair(Cp,H,y):
 P=Cp+[y]+H;k=len(Cp)+1;R=[row([*p,F(1),sq(p)])for p in P]+[[0,0,0,0,1]]
 return ((1<<k)-1)in strict_bank(R,False)

def save_bank(A):return [{'center':[str(x)for x in v],'radius2':str(r2)}for v,r2 in A]

def base():
 S=json.loads((D/'input.json').read_text());P=[[F(x)for x in p]for p in S['P']];n=len(P);T=set(S['T']);HF=facets(P,list(range(n)));outer=[i for i,p in enumerate(P)if any(dot(a,p)==b for *a,b in HF)];inner=[i for i in range(n)if i not in outer];Z=[];G={};B={};rng=random.Random(57113)
 for i in inner:
  Cp=[P[i]];H=[P[j]for j in outer];A,info=guards(Cp,H);assert A and len(A)<=2*len(H)-4;B[(i,)]=A;lo,hi=bounds(A)
  Z.append({'selected':[i],'excluded':outer,'bound_interval':[str(lo),str(hi)],'bank':save_bank(A),'stats':info})
 for i,j in C(range(n),2):
  q=robust_pair(P,(i,j));
  if q is None:continue
  Cp=[P[i],P[j]];H=[p for k,p in enumerate(P)if k not in (i,j)];A,info=guards(Cp,H);G[(i,j)]=A;lo,hi=bounds(A)
  assert len(A)<=2*info['rows']-4 if info['rows']>=4 else True
  Z.append({'selected':[i,j],'excluded':[k for k in range(n)if k not in (i,j)],'bound_interval':[str(lo),str(hi)],'bank':save_bank(A),'stats':info})
 # Verify guard union against direct physical ball sign feasibility, not against another center optimization.
 K=[];cases=0;ntrue=0
 for I,A in list(B.items())+list(G.items()):
  H=[P[j]for j in (outer if len(I)==1 else [k for k in range(n)if k not in I])];Cp=[P[i]for i in I]
  Q=[[F(rng.randint(-12,12),5)for j in range(3)]for _ in range(3)]
  if A:
   v,r2=A[0];Q.append(list(v));Q.append([p+(v[j]-p)/10 for j,p in enumerate(Cp[0])]);Q.append([p+(v[j]-p)*F(6,5)for j,p in enumerate(Cp[0])])
  for y in Q:
   if y in Cp+H:continue
   b=inside(y,A);a=actual_pair(Cp,H,y);assert a==b,(I,y,a,b);cases+=1;ntrue+=a;K.append({'I':list(I),'y':[str(x)for x in y],'true':a})
 D3=[I for I in C(inner,3)if mask(I)not in T];H4=[I for I in C(range(n),4)if all(mask(J)not in T for J in C(I,3))];rob=[I for I in H4 if all(J in G for J in C(I,2))]
 vals=[(I,max(bounds(B[(i,)])[1]for i in I))for I in D3];vals4=[(I,max(bounds(G[J])[1]for J in C(I,2)))for I in rob]
 O={'inner':inner,'outer':outer,'banks':Z,'singleton_bound_all':str(max(x[1]for x in vals)),'singleton_bound_best':str(min(x[1]for x in vals)),'robust4_bound_all':str(max(x[1]for x in vals4)),'robust4_bound_best':str(min(x[1]for x in vals4)),'empty_pair_banks':sum(not a for a in G.values()),'pair_banks':len(G),'direct_ball_cases':cases,'direct_true_cases':ntrue,'direct_tests':K}
 print(json.dumps(O,indent=2,sort_keys=True));print('BASE',cases,ntrue,'empty pair',O['empty_pair_banks'],'threshold',O['singleton_bound_all'],O['singleton_bound_best'],O['robust4_bound_all'],O['robust4_bound_best'],file=sys.stderr)

if __name__=='__main__':base()
