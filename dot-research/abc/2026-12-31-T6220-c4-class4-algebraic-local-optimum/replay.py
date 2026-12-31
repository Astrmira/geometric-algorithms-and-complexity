# Exact rational interval KKT certificate for the class-4 eight-contact stock.
# SymPy expands literal determinants. mpmath proposes only a rational
# preconditioner; every contraction and optimization claim is checked in Fraction arithmetic.
import sympy as S, json, itertools, math
from fractions import Fraction as F
import mpmath as mp
from itertools import combinations
C=[F(a) for a in ["0.6515421252161286566015786536991224107099272204662533058747394736008257","0.5635285994268817748631209121688892635425638160682660613755156206596464","0.5546393585843346557012029715434457614785559726461771344655063758919743","0.6054684261396738741335584641968956584777428550702515702843606809206729","0.5727715821345516149686238250690725681907306950352237753082625312119322","0.4515238297434590050143916857282932172174369435341848791219020660406508","0.6068780834592553408629326370340768305610551237708697325773601416993782","0.6295345476204498977656994559925644649319866689546475412519099679728935","0.69729732784359257651078572986935047971972710683205951273850727072595","0.5395748469064333479762714376921314959234931113595353840167658508402602","0.7629851241330186041414158131829371684446293688488365842278691527668571","0.6380551232426310076657921626352178360691894244808896503601351625063685","0.02116563723519880936370212215976541559504316386668129422303172042130959","33.52969369077263190709533482217805547977119247339443660345910679306051","1584.157061664658481975610623386946312407651819589008033032615679000897","1870.104312055636356444424922966329143690774335058825958699981717974061","6760.925230972808349889827087369572952523046996873013995904805629905889","36587.28910297420555731942315717942051408265839031398815877795773972176","384540.7839790058054179682216472970497010046022039598519341206433069236","1355.777270983388635306919322636895652949824589657792051319830088083538","62.40908327634842370053065016542878061500818775901573631350925772868479","3904.169948810838096800961660843775149187229233461163045428999170405964","69.11818274460320831801305250010959231957838684090006088114228238462411"]]
rad=F(1,10**30)
assert min(C)>rad
box=[(a-rad,a+rad) for a in C]
assert all(0<box[i][0]<box[i][1]<1 for i in range(12))
assert box[12][1]<box[13][0]
point=[(a,a) for a in C]
vs=S.symbols('z0:14');R=S.symbols('R');lam=S.symbols('l0:8');allv=vs+(R,)+lam;N=len(allv)
low=[(2,4,6,7),(0,1,5,7),(0,3,4,6),(3,5,6,7)]
high=[(2,4,5,6),(0,1,2,3),(1,3,4,5),(1,5,6,7)]
fix={(2,0):0,(1,0):1,(0,1):0,(7,1):1}
P=[];free=[];i=0
for j in range(8):
 row=[]
 for k in range(2):
   if (j,k) in fix:row.append(S.Integer(fix[j,k]))
   else:row.append(vs[i]);free.append((j,k));i+=1
 P.append(row)
assert i==12
L,H=vs[12:14]
# Exact monomial interval evaluation. Every free variable is positive in
# the certified box, so powers at endpoints have exact interval extrema.
def f(q):return F(int(q.p),int(q.q))
cache={}
def terms(expr):
 if expr not in cache:
    cache[expr]=[(tuple(zip([i for i,k in enumerate(ex) if k],[k for k in ex if k])),f(co)) for ex,co in S.Poly(expr,*allv,domain='QQ').terms()]
 return cache[expr]
def makepowers(B):
 return [[(a**k,b**k) for k in range(8)] for a,b in B]
PB=makepowers(box);PC=makepowers(point)
def ev(expr,pw=PB):
 lo=hi=F(0)
 for ex,co in terms(expr):
    a=b=abs(co)
    for i,k in ex:
       a*=pw[i][k][0];b*=pw[i][k][1]
    if co<0:lo-=b;hi-=a
    else:lo+=a;hi+=b
 return lo,hi
def mid(expr):a,b=ev(expr,PC);assert a==b;return a
def ip(a,b):
 v=[x*y for x in a for y in b];return min(v),max(v)
def isum(a,b):return(a[0]+b[0],a[1]+b[1])
def scale(a,b):return ip(a,(b,b))
def iabs(a):return max(abs(a[0]),abs(a[1]))
def norm(M):return max(sum(abs(x) for x in r) for r in M)
def inorm(M):return max(sum(iabs(x) for x in r) for r in M)
def mm(A,B):return [[sum(x*y for x,y in zip(a,b)) for b in zip(*B)] for a in A]
def imm(A,B):
 return [[isumall(ip(x,y) for x,y in zip(a,b)) for b in zip(*B)] for a in A]
def isumall(xs):
 l=h=F(0)
 for a,b in xs:l+=a;h+=b
 return l,h
def tr(A):return [list(a) for a in zip(*A)]
def inv(M):
 n=len(M);A=[list(row)+[F(i==j) for j in range(n)] for i,row in enumerate(M)]
 for j in range(n):
    i=next(i for i in range(j,n) if A[i][j]);A[i],A[j]=A[j],A[i]
    a=A[j][j];A[j]=[x/a for x in A[j]]
    for i in range(n):
       if i==j:continue
       a=A[i][j]
       if a:A[i]=[x-a*y for x,y in zip(A[i],A[j])]
 return [r[n:] for r in A]
def to_mid(M):return [[mid(x) for x in row] for row in M.tolist()]
def to_iv(M):return [[ev(x) for x in row] for row in M.tolist()]
def idelta(B,A):
 return [[(u-a,v-a) for (u,v),a in zip(row,b)] for row,b in zip(B,A)]
def dets(Q):
 D=S.Matrix([[*P[j],P[j][0]**2,1] for j in Q]).det(method='domain-ge')
 E=S.Matrix([[*P[j],P[j][1]**2,1] for j in Q]).det(method='domain-ge')
 return S.expand(D),S.expand(E)
GS=[];detbank={}
for a,Q in enumerate(low+high):
 D,E=dets(Q);detbank[Q]=(D,E);sg=(mid(E)>0)-(mid(E)<0);assert sg
 GS.append(S.expand((D+(L if a<4 else H)*E)*sg*(-1 if a<4 else 1)))
Jg=S.Matrix(GS).jacobian(vs)
LAG=H-R*L-sum(a*b for a,b in zip(lam,GS))
eq=S.Matrix(GS+[H-R*L]+[S.diff(LAG,a) for a in vs])
assert len(eq)==N==23
J=eq.jacobian(allv)
J0=to_mid(J);JB=to_iv(J);res=[mid(t) for t in eq]
# Propose a rounded rational inverse. Exact trust boundary: the following
# norm checks, not mpmath. This makes the proof independent of the proposal accuracy.
mp.mp.dps=90
MP=mp.matrix([[mp.mpf(q.numerator)/q.denominator for q in row] for row in J0])
Z=MP**-1
K=[[F(mp.nstr(Z[i,j],60)) for j in range(N)] for i in range(N)]
KJ=imm([[(x,x) for x in row] for row in K],JB)
err=[[(F(i==j)-v,F(i==j)-u) for j,(u,v) in enumerate(row)] for i,row in enumerate(KJ)]
eta=inorm(err);step=max(abs(a[0]) for a in mm(K,[[r] for r in res]))
assert eta<F(1,10**8)
assert step+eta*rad<rad
print('exact KKT contraction N',N,'box radius 1e-30','defect upper',float(eta),'center shift upper',float(step),flush=True)
# Constraint gradient full row rank and exact interval tangent basis.
A0all=to_mid(Jg);ABall=to_iv(Jg)
dep=[3,4,6,7,8,9,10,12];ind=[i for i in range(14) if i not in dep]
A0=[[r[j] for j in dep] for r in A0all];B0=[[r[j] for j in ind] for r in A0all]
AB=[[r[j] for j in dep] for r in ABall];BB=[[r[j] for j in ind] for r in ABall]
AI=inv(A0);deltaA=inorm(idelta(AB,A0));deltaB=inorm(idelta(BB,B0));e=norm(AI)*deltaA;assert e<1
V0=[[-x for x in r] for r in mm(AI,B0)]
dv=norm(AI)/(1-e)*(deltaB+deltaA*norm(V0))
T0=[];TB=[]
for j in range(14):
 if j in dep:
    row=V0[dep.index(j)];T0.append(row);TB.append([(a-dv,a+dv) for a in row])
 else:
    row=[F(i==ind.index(j)) for i in range(6)];T0.append(row);TB.append([(a,a) for a in row])
HH=S.hessian(LAG,vs);H0=to_mid(HH);HB=to_iv(HH)
M0=mm(mm(tr(T0),H0),T0);MB=imm(imm(tr(TB),HB),TB)
# Exact LDL positivity at center (Sylvester), then continuity of symmetric
# matrix spectrum via the Neumann bound.
A=[r[:] for r in M0];pivs=[]
for j in range(6):
  a=A[j][j];assert a>0;pivs.append(a)
  for i in range(j+1,6):
   for k in range(j+1,6):A[i][k]-=A[i][j]*A[j][k]/a
mi=inv(M0);md=inorm(idelta(MB,M0));neum=norm(mi)*md;assert neum<F(1,10**8)
assert min(C[15:])-rad>0
print('LICQ dependent coordinates',dep,'free',ind,'inverse perturbation',float(e),'tangent error',float(dv),flush=True)
print('reduced Hessian six LDL pivot signs',len(pivs),'all positive','min pivot display',float(min(pivs)),'Neumann defect',float(neum),'strict positive multipliers',len(lam),flush=True)
glo=F('39.8014705967588398852');ghi=F('39.8014705967588398853')
assert glo*glo<box[14][0]<box[14][1]<ghi*ghi
print('rigorous local contrast interval',str(glo),str(ghi),flush=True)
# Prove physical stock is nondegenerate and all inactive crossing walls
# satisfy strict inequalities throughout the same rational box.
def posiv(a):return a[0]>0
def negiv(a):return a[1]<0
T=sorted(combinations(range(8),3),key=lambda t:(t[2],t[0]));oc=0
for k,t in enumerate(T):
 b=ev(S.Matrix([[1,*P[j]] for j in t]).det())
 assert posiv(b) or negiv(b)
 oc|=int(posiv(b))<<k
assert oc==30328992650626643
positive=0;inactive=0;dots=[]
for Q in combinations(range(8),4):
 D,E=detbank.get(Q,(None,None))
 if D is None:D,E=dets(Q)
 dx,dy=ev(D),ev(E)
 assert (posiv(dx) or negiv(dx)) and (posiv(dy) or negiv(dy))
 sg=1 if posiv(dy) else -1
 if posiv(dx)==posiv(dy):continue
 positive+=1
 if Q not in low:assert posiv(ev(-sg*(D+L*E)));inactive+=1
 if Q not in high:assert posiv(ev(sg*(D+H*E)));inactive+=1
 dots.append(-mid(D)/mid(E))
assert positive==30 and inactive==52
print('orientation exact',oc,'rankone roots',positive,'strict inactive walls',inactive,flush=True)
# Strict TRUE rational physical upper witness using the center (not a
# promise based on the limiting stationary stock).
PP=[tuple(mid(a) for a in p) for p in P]
rhoL=min(dots)*(1-F(1,10**40));rhoH=max(dots)*(1+F(1,10**40))
assert 0<rhoL<rhoH and rhoH/rhoL<ghi**2
from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
import json
E=list(combinations(range(8),2));T=sorted(combinations(range(8),3),key=lambda t:(t[2],t[0]));Q=list(combinations(range(8),4));sub=lambda a,b:(a[0]-b[0],a[1]-b[1]);cr=lambda a,b:a[0]*b[1]-a[1]*b[0]

def traces(P,rho):
 # Independent physical center parameterization. n is Q-orthogonal to chord d,
 # so c=(a+b)/2+t*n gives exact equal power for a,b.
 B0={};checks=0;slacks=[]
 for i,j in E:
    a,b=P[i],P[j];d=sub(b,a);n=(-rho*d[1],d[0]);m=tuple((x+y)/2 for x,y in zip(a,b));qm=lambda u,v:u[0]*v[0]+rho*u[1]*v[1];assert qm(d,n)==0 and n!=(0,0)
    lower=[];upper=[]
    for k,p in enumerate(P):
       if k in (i,j):continue
       h=2*qm(sub(p,a),n);g=qm(sub(p,a),sub(p,b));assert h!=0
       (upper if h>0 else lower).append(g/h)
    lo=max(lower,default=None);hi=min(upper,default=None)
    if lo is not None and hi is not None and lo>=hi:continue
    t=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0);center=(m[0]+t*n[0],m[1]+t*n[1]);power=lambda p:qm(sub(p,center),sub(p,center));R=power(a);assert R==power(b)>0
    ds=[power(p)-R for k,p in enumerate(P) if k not in(i,j)];assert all(x>0 for x in ds);checks+=len(ds);slacks.extend(ds)
    # A rational radius-square expansion gives strict interior for exactly the chosen pair.
    R0=R+min(ds)/2;assert all((power(p)<R0)==(k in(i,j)) for k,p in enumerate(P));B0[i,j]=(center,R0)
 return B0,checks,min(slacks)


Z0,c0,m0=traces(PP,rhoL);Z1,c1,m1=traces(PP,rhoH)
assert len(set(Z0)|set(Z1))==28
print('strict true rational upper witness endpoint edges',len(Z0),len(Z1),'all28','outsider exact checks',c0+c1,'squared contrast strictly below',str(ghi),flush=True)
print('rational witness',json.dumps({'class':4,'orientation_code':oc,'P':[[str(a) for a in p] for p in PP],'rho_low':str(rhoL),'rho_high':str(rhoH),'claimed_upper':'39.8014705967588398853'}),flush=True)
