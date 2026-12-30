import sympy as S
from itertools import combinations
from fractions import Fraction as F
import json,random
x=S.Symbol('x')
R=S.Rational
# Independently symbolic check the four-point secant identity and quartic square center.
a,b,c,u,v,w=S.symbols('a b c u v w')
t13=(a*u+b*v)/(a+b);t24=(b*v+c*w)/(b+c);t14=(a*u+b*v+c*w)/(a+b+c)
lhs=(u-v)*(u+v+t13)/2+c/(b+c)*(v-w)*(v+w+t24)/2-(u-t24)*(u+t24+t14)/2
rhs=c*(a*(u-w)+b*(v-w))*((b+c)*(u-v)-(a+b)*(v-w))/(2*(a+b)*(b+c)*(a+b+c))
assert S.cancel(lhs-rhs)==0
A,r,h,z,L,tau,y=S.symbols('A r h z L tau y')
Y=r*A*A+h*A;Z=z*A;W=z*Y;K=r*r*A**3+R(3,2)*r*h*A*A+L*A
U=r**3*A**4/2+r*r*h*A**3+r*L*A*A+(L*h-h**3/2)*A
B=(3*Y+Z)/2;C=K+z*Y/2
q=A*((tau+x)**3-tau**3)+B*(tau+x)**2+(3*Y-B)*tau*tau+C*(tau+x)+(W-C)*tau+U
q=S.Poly(S.expand(q.subs(A,y-(h+x)/(2*r))),y)
B2=r*(-3*h*h+4*L+12*tau*tau+12*tau*x+4*tau*z+3*x*x+2*x*z)/4
for j,val in [(1,0),(2,B2),(3,0),(4,r**3/2)]:
    assert S.cancel(q.coeff_monomial(y**j)-val)==0
xx=c/(c+1-b);yy=b/(b+1-c)
assert S.cancel((b-xx)/(xx-1)-(c-b))==0
assert S.cancel((c-yy)/(yy-1)-(b-c))==0
# Independent rational linear consistency check for complete 4-label cubical difference equations.
def rank(M):
    M=[list(map(F,r)) for r in M];n=len(M);m=len(M[0]);j0=0
    for j in range(m):
      i=next((i for i in range(j0,n) if M[i][j]),None)
      if i is None:continue
      M[j0],M[i]=M[i],M[j0];v=M[j0][j]
      M[j0]=[x/v for x in M[j0]]
      for i in range(j0+1,n):
        t=M[i][j]
        if t:M[i]=[x-t*y for x,y in zip(M[i],M[j0])]
      j0+=1
      if j0==n:break
    return j0
def linrows(A,Y):
    n=len(A);out=[]
    for i,j in combinations(range(n),2):
        da=A[i]-A[j];dy=Y[i]-Y[j]
        a=[F(0)]*(2*n+1);a[i]=-da*dy;a[j]=da*dy;a[n+i]=da*da;a[n+j]=-da*da;a[-1]=-dy**3/2
        out.append(a)
    return out
rng=random.Random(77331)
accepted=rejected=skipped=0
for case in range(450):
    A=sorted(F(y) for y in rng.sample(range(-18,19),4))
    if case%3==0:
        r=F(rng.choice([-2,-1,1,2]),rng.randint(1,7));h=F(rng.randint(-7,7),rng.randint(1,5));y0=F(rng.randint(-5,5))
        Y=[r*a*a+h*a+y0 for a in A]
    else:Y=[F(rng.randint(-20,20),rng.randint(1,10)) for _ in A]
    if any((A[j]-A[i])*(Y[k]-Y[i])==(A[k]-A[i])*(Y[j]-Y[i]) for i,j,k in combinations(range(4),3)):
        skipped+=1;continue
    rr=linrows(A,Y);consistent=rank([r[:-1] for r in rr])==rank(rr)
    t=[(Y[i+1]-Y[i])/(A[i+1]-A[i]) for i in range(3)]
    expected=(t[1]-t[0])/(A[2]-A[0])==(t[2]-t[1])/(A[3]-A[1])
    assert consistent==expected
    if consistent:accepted+=1
    else:rejected+=1
# Literal banks: return p_i coefficient tuple and d_i coefficient tuple; all exact rationals.
def bank_rows(coords,z0=R(0),zconst=R(0),wconst=R(0)):
    # coords are A,Y,K,U
    out=[]
    for i,(A,Y,K,U) in enumerate(coords):
        A,Y,K,U=map(R,(A,Y,K,U));Z=z0*A+zconst;W=z0*Y+wconst
        B=(3*Y+Z)/2;C=K+z0*Y/2;D=R((i*i+3*i)%11-5,7)
        out.append(((A,B,C,D),(-A,3*Y-B,W-C,U-D)))
    return out
def parabola(vals,r,h,L,z0,extra=None):
    vals=list(map(R,vals));r,h,L,z0=map(R,(r,h,L,z0))
    coords=[(A,r*A*A+h*A+R(2,7),r*r*A**3+R(3,2)*r*h*A*A+L*A+R(1,8),r**3*A**4/2+r*r*h*A**3+r*L*A*A+(L*h-h**3/2)*A+R(3,11))for A in vals]
    assert extra is None
    return bank_rows(coords,z0,R(1,5),R(-3,7)),(len(vals),r,h,L,z0)
# exact complete-line group with one exceptional label (all others Y=0).
coords=[]
for A in [R(-4),R(-1),R(0),R(2),R(5),R(7)]:
    coords.append((A,R(0),-R(1,2)/(10-A),R(0)))
coords.append((R(10),R(1),R(0),R(0)))
lineplus=bank_rows(coords)
# exact exceptional five-point parabola group, not a generic parabola's full stock
coords=[(R(A),R(A*A),R(A**3),R(A**4,2))for A in (0,1,2,3)]
coords.append((R(3,2),R(3,2),R(0),-R(3,4)))
outlier=bank_rows(coords)
# A completely collinear group using arbitrary cubic profiles, common affine root t=tau+beta.
collinear=[]
s=S.Symbol('s');bet=R(-5,7)
for i,A in enumerate([-5,-3,0,1,4,8,10]):
    p=(R(A),R((i*17)%13-5,3),R((i*41)%19-8,5),R(i*i-4,7))
    pp=S.Poly(-sum(p[j]*(s+bet)**(3-j)for j in range(4)),s)
    collinear.append((p,tuple(pp.nth(j)for j in range(3,-1,-1))))
# Exact leading-affine lines verify all 4 coefficients, then actual full strict word.
def evalp(p,t):return sum(c*t**(3-j)for j,c in enumerate(p))
def make_scores(data,tau):
    return [S.Poly(evalp(p,tau+x)+evalp(d,tau),x,domain=S.QQ) for p,d in data]
def validate_lines(data):
    assert len({p[0] for p,d in data})==len(data)
    cnt=0
    for i,j in combinations(range(len(data)),2):
        p,d=data[i];q,e=data[j];beta=-(p[1]+d[1]-q[1]-e[1])/(3*(p[0]-q[0]))
        f=S.Poly(evalp(p,s+beta)-evalp(q,s+beta)+evalp(d,s)-evalp(e,s),s)
        assert f.is_zero
        cnt+=4
    return cnt
def cand(prof,tau,t,A):
    n,r,h,L,z=prof;A=A[:n];ct=-(h+t)/(2*r);d=[(a-ct)**2 for a in A]
    if r>0:return set(i for i,v in enumerate(d)if v in (min(d),max(d)))
    B=r*(-3*h*h+4*L+12*tau*tau+12*tau*t+4*tau*z+3*t*t+2*t*z)/4
    v0=-B/r**3
    if v0<=0:return {i for i,v in enumerate(d)if v==min(d)}
    q=set()
    for left in (True,False):
        ids=[i for i,a in enumerate(A)if (a<=ct if left else a>=ct)]
        for fn,cond in [(max,lambda g:g<=v0),(min,lambda g:g>=v0)]:
            v=[d[i]for i in ids if cond(d[i])]
            if v:q.update(i for i in ids if d[i]==fn(v))
    return q
def strict_word(data,tau,prof):
    P=make_scores(data,tau);n=len(P);A=[p[0]for p,d in data]
    registry={}
    # Factor first so simultaneous roots of distinct comparisons have exact literal identity.
    for i,j in combinations(range(n),2):
        f=P[i]-P[j];assert f.degree()==3
        for g,k in S.factor_list(f)[1]:
            g=g.monic();key=tuple(g.all_coeffs())
            if key not in registry:registry[key]=[g,set()]
            registry[key][1].add((i,j))
    events=[]
    for g,pairs in registry.values():
        for (a,b),k in g.intervals(eps=R(1,10**8)):
            assert k==1
            events.append([a,b,g,pairs])
    # Disjoint isolating intervals for roots of distinct irreducible rational factors.
    rounds=0
    while True:
        events.sort(key=lambda z:(z[0],z[1]))
        bad=set()
        for i in range(len(events)-1):
            if events[i][1]>=events[i+1][0]:bad.update([i,i+1])
        if not bad:break
        rounds+=1;assert rounds<30
        for i in bad:
            a,b,g,_=events[i]
            if a!=b:
                events[i][0],events[i][1]=g.refine_root(a,b,eps=(b-a)/16)
    probes=[events[0][0]-1]+[(events[i][1]+events[i+1][0])/2 for i in range(len(events)-1)]+[events[-1][1]+1]
    winners=[];checks=0;candchecks=0;quarticchecks=0
    for t in probes:
        V=[f.eval(t) for f in P];i=max(range(n),key=lambda j:V[j]);assert all(V[i]>V[j]for j in range(n)if j!=i)
        winners.append(i);checks+=n-1
        if prof is not None:
            m,r,h,L,z=prof
            j=max(range(m),key=lambda j:V[j]);assert j in cand(prof,tau,t,A);candchecks+=1
            ct=-(h+t)/(2*r);B=r*(-3*h*h+4*L+12*tau*tau+12*tau*t+4*tau*z+3*t*t+2*t*z)/4
            qs=[r**3/2*(a-ct)**4+B*(a-ct)**2 for a in A[:m]]
            assert all(V[i]-V[0]==qs[i]-qs[0] for i in range(m));quarticchecks+=m-1
    word=[winners[0]];splits=0;switches=0;affinevis=0;nonadj=0
    order=sorted(range(n),key=lambda j:A[j]);rankk={j:i for i,j in enumerate(order)}
    for idx,(a,b,g,pairs) in enumerate(events):
        i,j=winners[idx],winners[idx+1]
        if i!=j:
            assert tuple(sorted((i,j))) in pairs;word.append(j);switches+=1
            p,d=data[i];q,e=data[j];beta=-(p[1]+d[1]-q[1]-e[1])/(3*(p[0]-q[0]))
            if g.eval(beta)==0 and a<=beta<=b:
                affinevis+=1
                if abs(rankk[i]-rankk[j]) not in (1,n-1):nonadj+=1
        elif any(i in pair for pair in pairs):
            word.append(i);splits+=1
    assert len(word)<=240*n
    return dict(labels=n,parameter=str(tau),pair_factors=len(registry),distinct_real_roots=len(events),strict_winner_sign_checks=checks,candidate_checks=candchecks,parity_formula_checks=quarticchecks,strict_runs=len(word),switches=switches,tangency_splits=splits,visible_affine_switches=affinevis,nonadjacent_nonextreme_affine_switches=nonadj,refinement_rounds=rounds,winner_word=word)
banks=[]
banks.append(('positive',*parabola([-7,-4,-3,-1,0,2,5,6],R(1),R(1,3),R(-3),R(2,5)),[R(-2),R(1,3),R(3)]))
banks.append(('negative',*parabola([-5,-3,-1,0,2,3,6],R(-1),R(0),R(-35,4),R(0)),[R(0),R(2,3),R(-3)]))
banks.append(('negative-other',*parabola([-5,-3,-1,1,3,5,8,11],R(-2,3),R(3,5),R(-18),R(1,7)),[R(-1),R(1,4)]))
banks.append(('lineplus',lineplus,None,[R(0),R(-2,5),R(2)]))
banks.append(('exceptional-five',outlier,(4,R(1),R(0),R(0),R(0)),[R(-2),R(0),R(2)]))
banks.append(('collinear',collinear,None,[R(-1),R(0),R(1)]))
controls=[];linechecks=0
for name,data,prof,params in banks:
    linechecks+=validate_lines(data)
    for tau in params:
        res=strict_word(data,tau,prof);res['bank']=name;controls.append(res)
    if name=='negative':
        vals=make_scores(data,R(0));i=1;j=5
        assert vals[i].eval(0)==vals[j].eval(0)
        assert all(vals[i].eval(0)>vals[k].eval(0)for k in range(len(vals))if k not in (i,j))
        assert (vals[i]-vals[j]).diff().eval(0)!=0
# Explicit distinct off-parabola points of two matchings cannot be jointly completed.
# Anchors 0,1,3,7 from the parabola; both single additions are exact.
coords=[(R(A),R(A*A),R(A**3),R(A**4,2))for A in [0,1,3,7]]
p=(R(7,3),R(7,3),R(-35,3),R(-77,6))
q=(R(7,5),R(21,5),R(91,5),R(357,10))
def rel(p,q):
    A,Y,K,U=[a-b for a,b in zip(p,q)];return A*A*U-A*Y*K+Y**3/2
assert all(rel(p,a)==0 and rel(q,a)==0 for a in coords)
assert rel(q,p)==R(21952,225)
print(json.dumps(dict(symbolic_identities=7,random_quadruple_consistent=accepted,random_quadruple_inconsistent=rejected,random_quadruple_skipped_collinear=skipped,affine_line_coefficient_checks=linechecks,nonadjacent_actual_switch_at_zero=True,single_off_parabola_actual=True,two_outlier_pair_residual=str(rel(q,p)),controls=controls),separators=(',',':')))
