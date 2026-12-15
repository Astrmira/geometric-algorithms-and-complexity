"""Integer regression checks for the exceptional endpoint argument."""
from itertools import product
from math import prod


def sign(x):
    return (x > 0) - (x < 0)


def evalp(coef, x):
    return sum(a*x**i for i, a in enumerate(coef))


def multiply(p, q):
    return [sum(p[i]*q[d-i] for i in range(len(p)) if 0 <= d-i < len(q))
            for d in range(len(p)+len(q)-1)]


def diffpoly(p, q):
    return [(p[i] if i<len(p) else 0)-(q[i] if i<len(q) else 0)
            for i in range(max(len(p),len(q)))]


def deriv(p):
    return [i*p[i] for i in range(1, len(p))]


def third(q, l):
    # numerator of (q/l)''' with denominator l^4.
    for j in range(1,4):
        q = diffpoly(multiply(deriv(q), l),
                     [j*a for a in multiply(q, deriv(l))])
    return q


def check():
    # Surface (t,t^2,y,v(t)y). Every change of denominator sign over
    # consecutive integer rows is real; h''' is used to count sign
    # cells on the grid, not to certify a derivative bound between rows.
    v=[1]
    for r in (5,15,29,43,55):
        v=multiply(v,[-r,1])
    assert all(evalp(v,t)==prod(t-r for r in (5,15,29,43,55))
               for t in range(61))
    tests=[]
    for p,a,b in product(range(5,60,10), (-23,-7,4,21,35), (-1,1)):
        q=[(p*p-13)*100000,-2*p*100000,100000]
        l=[a*3000] + [0]*5
        l=[d+b*c for c,d in zip(v,l)]
        num=third(q,l)
        assert any(num)
        den=[evalp(l,t) for t in range(61)]
        assert all(den)
        # y=0 on every guard so all guard scores are strictly positive.
        assert all(evalp(q,t)>0 for t in range(0,61,10))
        tests.append((q,den,[sign(evalp(num,t)) for t in range(61)]))
    changes=max(sum(a*b<0 for a,b in zip(d,d[1:])) for _,d,_ in tests)
    assert changes==5
    agreeing=opposite=rescued=0
    for (qi,li,_),(qj,lj,_) in product(tests,repeat=2):
        for t in range(1,60):
            if t%10==0:
                continue
            g=t//10*10
            if any(not all(L[s]*L[t]>0 for s in range(g,g+11))
                   for L in (li,lj)):
                continue
            def H(s):
                return sign(li[s])*(li[s]*evalp(qj,s)-lj[s]*evalp(qi,s))
            for y in (-40,-2,-1,0,1,2,40):
                if not evalp(qi,t)+li[t]*y<0<evalp(qj,t)+lj[t]*y:
                    continue
                if li[t]*lj[t]>0:
                    agreeing+=1
                    assert H(t)>0
                else:
                    opposite+=1
                    assert H(g)>0 and H(g+10)>0
                    rescued+=H(t)<=0
    assert min(agreeing,opposite,rescued)>0
    print(f"tests={len(tests)} max_vertical_reversals={changes}")
    print(f"agree={agreeing} opposite={opposite} need_guard={rescued}")


def constants():
    for M in range(1,2049):
        # rho=1/h, mu=1/(64h)
        h=2*M
        L=2*M+2
        A=16*h
        D=81920*A*L*h*h
        assert D>64*h*L
        assert 640*2*A*L*64*h*h<=D
        assert 3*A-16*h>=A
        assert 24*A+144*4*A*A<=640*A*A
    print("moment and deletion constants: 2048 formats")


if __name__=="__main__":
    check()
    constants()
