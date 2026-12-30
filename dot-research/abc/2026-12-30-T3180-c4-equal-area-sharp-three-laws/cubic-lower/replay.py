from fractions import Fraction as Q
from itertools import product
from random import Random

def unit(s):
    D=1+s*s
    return (1-s*s)/D, 2*s/D

def poly(c,x):
    return sum(a*x**j for j,a in enumerate(c))

def H(c,t,p):
    x,y=p;c0,c1,c2,c3=c
    return t**3*c0*x+t*t*c1*y/2+t*c2*(x-(x*x-y*y))/6+c3*(2*y-2*x*y)/8

def ell(c,t,u):
    c0,c1,c2,c3=c
    lx=t**3*c0+t*c2/6
    ly=t*t*c1/2+c3/4
    A=t*c2/3
    B=c3/4
    a=1+u*A;b=u*B
    if a<=0:return None
    d=(1+b*b)/a
    assert a*d-b*b==1
    return (u*lx,u*ly),(a,b,d)

def F(p,E):
    (cx,cy),(a,b,d)=E
    x,y=p[0]-cx,p[1]-cy
    return a*x*x+2*b*x*y+d*y*y-1

def cross(p,q,r):
    return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])

def convex(P):
    return all(cross(P[i],P[(i+1)%len(P)],P[j])>0
      for i,j in product(range(len(P)),repeat=2) if j not in (i,(i+1)%len(P)))

rand=Random(713923)
banks=actual=inside=outside=convex_checks=det_checks=physical_checks=0
largest_t_exp=largest_u_exp=0
for h in range(24):
    cnum=5+h%9
    m=8+h%13
    C=[tuple(Q(rand.randrange(-30,31),rand.choice([1,7,19])) for _ in range(4)) for _ in range(cnum)]
    # Include pure modes which independently test all coefficient directions.
    C += [tuple(Q(i==j) for i in range(4)) for j in range(4)]
    C=list(dict.fromkeys(C))
    X=sorted(set(Q(rand.randrange(-150,151),23) for j in range(2*m)))[:m]
    Y=[]
    for i,x in enumerate(X):
        b=poly(C[i%len(C)],x)
        # A genuinely strict offset, avoid accidental equality to any other score.
        offset=Q((-1)**i,10**(2+i%4))
        while any(b+offset==poly(c,x) for c in C):offset/=2
        Y.append(b+offset)
    rows=list(zip(X,Y));table={(i,j):y<poly(c,x) for (i,(x,y)),(j,c) in product(enumerate(rows),enumerate(C))}
    rho=min(abs(y-poly(c,x)) for x,y in rows for c in C)
    assert rho>0
    for t_exp in range(1,201):
        t=Q(1,2**t_exp)
        if all(abs(H(c,t,unit(t*x))/t**3-poly(c,x))<rho/4 for x,y in rows for c in C):break
    else:raise AssertionError('Taylor control did not close')
    for u_exp in range(1,301):
        u=Q(1,2**u_exp)
        E=[ell(c,t,u) for c in C]
        if any(e is None for e in E):continue
        P=[tuple((1+u*t**3*y)*v for v in unit(t*x)) for x,y in rows]
        # Strong neighborhood and aspect cap: symmetric positive matrix max eigen
        # no more than max row sum in abs; det 1 then axis ratio <= cap.
        if any(max(a+abs(b),d+abs(b))>Q(257,256) for z,(a,b,d) in E):continue
        if any(F((0,0),e)>=0 for e in E):continue
        if any((F(P[i],E[j])<0)!=v or F(P[i],E[j])==0 for (i,j),v in table.items()):continue
        if not convex(P):continue
        break
    else:raise AssertionError('physical controls did not close')
    banks+=1;actual+=len(table);inside+=sum(table.values());outside+=len(table)-sum(table.values())
    largest_t_exp=max(largest_t_exp,t_exp);largest_u_exp=max(largest_u_exp,u_exp)
    convex_checks+=len(P)*(len(P)-2)
    for e in E:
        (cx,cy),(a,b,d)=e
        assert a>0 and d>0 and a*d-b*b==1
        det_checks+=1
    # Independently transport to a common-area noncircular base via a rational
    # affine map with determinant 1, checking the exact physical table.
    sax,say=Q(3,2),Q(2,3)
    tr=(Q(4,7),Q(-3,11))
    def trans(p):return tr[0]+sax*p[0],tr[1]+say*p[1]
    PE=[(trans(z),(a/sax**2,b/(sax*say),d/say**2)) for z,(a,b,d) in E]
    for e in PE:
        (cx,cy),(a,b,d)=e
        assert a*d-b*b==1
    for (i,j),v in table.items():
        assert F(trans(P[i]),PE[j])==F(P[i],E[j])
        assert (F(trans(P[i]),PE[j])<0)==v
        physical_checks+=1

print('independent cubic incidence stocks',banks,'strict true comparisons',actual,'inside',inside,'outside',outside)
print('exact unit-area positive matrices',det_checks,'strict convex-position checks',convex_checks,'independent physical affine comparisons',physical_checks)
print('largest dyadic t exponent',largest_t_exp,'largest dyadic u exponent',largest_u_exp,'ALL PASS')
