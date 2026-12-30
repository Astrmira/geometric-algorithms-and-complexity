import sympy as S
from itertools import combinations,product
import json
R=S.Rational;x,s,a,y=S.symbols('x s a y')
def mk(A,Y,Z,W,C,U,D=R(0)):
    A,Y,Z,W,C,U,D=map(R,(A,Y,Z,W,C,U,D));B=(3*Y+Z)/2
    return ((A,B,C,D),(-A,3*Y-B,W-C,U-D))
def line(d):
    p,q=d;return (p[0],(p[1]+q[1])/3,p[1]-q[1],p[2]+q[2])
def ev(p,t):return sum(c*t**(3-j)for j,c in enumerate(p))
def scores(data,tau):return [S.Poly(ev(p,tau+x)+ev(q,tau),x,domain=S.QQ)for p,q in data]
def tie(data,i,j):
    A,Y,Z,W=[u-v for u,v in zip(line(data[i]),line(data[j]))]
    if A*W!=Y*Z:return None
    t=-Y/A;p,q=data[i];u,v=data[j]
    if S.Poly(ev(p,s+t)-ev(u,s+t)+ev(q,s)-ev(v,s),s).is_zero:return t
    return None
def verify(data,m):
    n=len(data);assert min(m,n-m)>=3 and len({line(d)[0]for d in data})==n
    cross=0;inside=0;skew0=skew1=0
    for i in range(m):
      for j in range(m,n):assert tie(data,i,j) is not None;cross+=1
    for L in [range(m),range(m,n)]:
      for i,j in combinations(L,2):
        if tie(data,i,j) is not None:inside+=1
        A,Y,Z,W=[u-v for u,v in zip(line(data[i]),line(data[j]))]
        if A*W!=Y*Z:
            if i<m:skew0+=1
            else:skew1+=1
    return dict(cross=cross,inside_affine=inside,skew_pairs_first=skew0,skew_pairs_second=skew1)
def strict_word(data,tau):
    P=scores(data,tau);n=len(P);reg={}
    for i,j in combinations(range(n),2):
      f=P[i]-P[j];assert f.degree()==3
      for g,k in S.factor_list(f)[1]:
        g=g.monic();key=tuple(g.all_coeffs())
        if key not in reg:reg[key]=[g,set()]
        reg[key][1].add((i,j))
    events=[]
    for g,pairs in reg.values():
      for (a,b),k in g.intervals(eps=R(1,10**9)):
        assert k==1;events.append([a,b,g,pairs])
    rounds=0
    while True:
      events.sort(key=lambda e:(e[0],e[1]));bad=set()
      for i in range(len(events)-1):
        if events[i][1]>=events[i+1][0]:bad.update([i,i+1])
      if not bad:break
      rounds+=1;assert rounds<40
      for i in bad:
        a,b,g,_=events[i]
        if a!=b:events[i][0],events[i][1]=g.refine_root(a,b,eps=(b-a)/16)
    probes=[events[0][0]-1]+[(events[i][1]+events[i+1][0])/2 for i in range(len(events)-1)]+[events[-1][1]+1]
    win=[];strict=0
    for t in probes:
        v=[f.eval(t)for f in P];j=max(range(n),key=lambda k:v[k]);assert all(v[j]>v[k]for k in range(n)if k!=j);win.append(j);strict+=n-1
    word=[win[0]];ns=0;visible=0
    for k,(a,b,g,pairs) in enumerate(events):
        i,j=win[k],win[k+1]
        if i!=j:
            assert tuple(sorted((i,j))) in pairs;word.append(j)
            t=tie(data,i,j)
            if t is not None and a<=t<=b and g.eval(t)==0:visible+=1
        elif any(i in pair for pair in pairs):word.append(i);ns+=1
    return dict(parameter=str(tau),pair_factors=len(reg),distinct_real_roots=len(events),winner_signs=strict,strict_runs=len(word),tangency_splits=ns,visible_affine_switches=visible,refinements=rounds,word=word),probes
# True regulus from (x,y,z)=(u+v,uv,u-v), opposite rulings solely.
U=[-6,-4,-1,2,5];V=[-5,-3,0,1,4]
reg=[mk(u,-u*u,-1,2*u,u**3+u,-R(u**4,2))for u in U]+[mk(v,-v*v,1,-2*v,v**3-v,-R(v**4,2))for v in V]
info=verify(reg,len(U));assert info['inside_affine']==0 and info['skew_pairs_first']==10 and info['skew_pairs_second']==10
def vec(d):
    A,Y,Z,W=line(d);return S.Matrix([0,Y,W]),S.Matrix([1,A,Z])
interp_checks=0;geom_checks=0
def geom_interp(data,m,tau):
    global interp_checks,geom_checks
    for I,J in [(list(range(m)),list(range(m,len(data)))),(list(range(m,len(data))),list(range(m)))]:
      b1,b2,b3=J[:3];o1,v1=vec(data[b1]);o2,v2=vec(data[b2]);o3,v3=vec(data[b3]);P=scores(data,tau)
      for i in I:
        u=tie(data,i,b1);p=o1+u*v1;n=(p-o2).cross(v2);q=o3-v3*n.dot(o3-o2)/n.dot(v3);d=q-p
        coeff=(d[1]/d[0],p[1]-p[0]*d[1]/d[0],d[2]/d[0],p[2]-p[0]*d[2]/d[0]);assert coeff==line(data[i]);geom_checks+=4
        ts=[tie(data,i,j)for j in J[:3]];assert len(set(ts))==3;A=coeff[0]
        fit=sum((P[j].eval(t)-A*t**3)*S.prod((x-w)/(t-w)for w in ts if w!=t)for j,t in zip(J[:3],ts))
        assert S.Poly(fit+A*x**3,x)==P[i];interp_checks+=4
# Planar elliptic family y^2=a^3-25a with three collinear anchors.
Bdata=[mk(A,0,0,0,-R(A*A,2),0)for A in [-5,0,5]]
ellcoords=[(R(-4),R(6)),(R(-5,9),R(100,27)),(R(25,4),R(75,8)),(R(45),R(300)),(R(1681,144),R(62279,1728)),(R(-4805,2401),R(762600,117649)),(R(-3600,1681),R(455700,68921)),(R(12005,961),R(1205400,29791))]
for A,Y in ellcoords:assert Y*Y==A**3-25*A
Edata=[mk(A,Y,0,0,A*A-R(25,2),A*Y/2)for A,Y in ellcoords]
ell=Edata+Bdata
# Independently derive elimination (not assuming a guessed elliptic curve).
M=[]
for A in [-5,0,5]:
    d=a-A;M.append([d*d,d*y,d*y*R(A*A,2)-y**3/2])
det=S.factor(S.det(S.Matrix(M)));assert S.expand(det-(-125*y*y*(y*y-a**3+25*a)))==0
ellcritical=0;ellprobes=0;ellcandidate_checks=0;ellinterior=0
def ellipsoid_derivative(tau,probes):
    global ellcritical,ellprobes,ellcandidate_checks,ellinterior
    # q(a,y;x) with fixed tau, independent of the direct-bank coefficient assembly.
    q=a*((tau+x)**3-tau**3)+R(3,2)*y*((tau+x)**2+tau*tau)+(a*a-R(25,2))*x+a*y/2
    f=y*y-a**3+25*a;H=S.diff(q,a)*S.diff(f,y)-S.diff(q,y)*S.diff(f,a)
    generic=S.resultant(f,H,y);assert generic!=0;ellcritical+=1
    pp=scores(ell,tau)
    # Every sample position checks all actual labels against formula (each real branch positive y).
    for t in probes:
        for i,(A,Y) in enumerate(ellcoords):
            assert q.subs({a:A,y:Y,x:t})==pp[i].eval(t);ellprobes+=1
        # Two positive-y smooth branches, each now has four stored labels. Check the
        # actual branch maximizer against its critical-root bracketing property.
        Rf=S.Poly(generic.subs(x,t),a)
        assert not Rf.is_zero;Rf=Rf.sqf_part()
        for neg in (True,False):
            ids=sorted((i for i,(A,Y)in enumerate(ellcoords) if (A<0)==neg),key=lambda i:ellcoords[i][0])
            V=[pp[i].eval(t)for i in ids];j=max(range(len(V)),key=lambda j:V[j])
            assert V.count(V[j])==1;ellcandidate_checks+=1
            if j not in (0,len(ids)-1):
                lo=ellcoords[ids[j-1]][0];hi=ellcoords[ids[j+1]][0];Z=Rf
                for h in (lo,hi):
                    if Z.eval(h)==0:Z=Z.exquo(S.Poly(a-h,a))
                assert Z.count_roots(lo,hi)>0;ellinterior+=1
    # exact elimination test on arbitrary line derivative evaluations: resultant evaluated
    # at a stored point vanishes whenever H does; compare norm product over y=+-Y.
    for A,Y in ellcoords:
        got=S.expand(generic.subs(a,A));want=S.expand(H.subs({a:A,y:Y})*H.subs({a:A,y:-Y}));assert S.expand(got-want)==0;ellcritical+=1
# Mixed plane+pencil case: 3 collinear A anchor lines through p=(0,0,0).
mix=Bdata+Edata[:2]+[mk(2,0,1,0,1,0),mk(3,0,-2,0,-1,0)]
# Two-sided skew pair but no skew triple; exact rational pencil geometry.
geom=[(2,0,1,0),(R(4,3),0,R(1,3),0),(-2,4,-1,2),(0,0,0,0),(1,1,0,1),(R(5,3),R(1,3),R(2,3),R(1,3))]
C=[-1,R(2,3),-1,R(3,2),0,0];UU=[1,1,0,1,0,0];pencils=[mk(*g,c,u)for g,c,u in zip(geom,C,UU)]
# Fully concurrent, non-coplanar: all lines hit x=0, common constant U.
conc=[mk(A,0,Z,0,C,0)for A,Z,C in [(-4,2,1),(-1,-1,5),(2,3,-2),(3,0,2),(5,-2,1),(8,4,-3)]]
banks=[('regulus',reg,len(U),[R(-2),R(0),R(5,7),R(3)]),('elliptic-plane',ell,len(Edata),[R(-1),R(0),R(2)]),('mixed-plane-pencil',mix,len(Bdata),[R(-1),R(0),R(2)]),('double-pencil',pencils,3,[R(-1),R(0),R(1)]),('concurrent',conc,3,[R(-2),R(0),R(3)])]
result=[];geometry=[]
for name,data,m,taus in banks:
    g=verify(data,m);g['name']=name;g['labels']=len(data);geometry.append(g)
    for tau in taus:
        res,probes=strict_word(data,tau);res['bank']=name;result.append(res)
        if name=='regulus':geom_interp(data,m,tau)
        if name=='elliptic-plane':ellipsoid_derivative(tau,probes)
print(json.dumps(dict(geometry=geometry,regulus_geometric_coefficient_checks=geom_checks,regulus_interpolation_coefficient_checks=interp_checks,planar_elimination_factor=str(det),elliptic_critical_resultant_checks=ellcritical,elliptic_score_formula_checks=ellprobes,elliptic_branch_candidate_checks=ellcandidate_checks,elliptic_interior_root_bracket_checks=ellinterior,stocks=result),separators=(',',':')))
