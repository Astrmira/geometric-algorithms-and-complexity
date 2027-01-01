import json
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
def add(a,b): return a[0]+b[0],a[1]+b[1]
def sub(a,b): return a[0]-b[0],a[1]-b[1]
def mul(t,a): return t*a[0],t*a[1]
def mix(a,b,t): return add(a,mul(t,sub(b,a)))
def cross(a,b): return a[0]*b[1]-a[1]*b[0]
def det(a,b,q): return cross(sub(b,a),sub(q,a))
def meet(a,b,c,d):
    w,z=sub(b,a),sub(d,c)
    t=cross(sub(c,a),z)/cross(w,z)
    return add(a,mul(t,w))
def clip(C,a,b):
    D=[]
    for p,q in zip(C,C[1:]+C[:1]):
        u,v=det(a,b,p),det(a,b,q)
        if u>=0:D.append(p)
        if u*v<0:D.append(mix(p,q,u/(u-v)))
    return D
def avg(C): return (sum(p[0] for p in C)/len(C),sum(p[1] for p in C)/len(C))
def circle(t):return ((1-t*t)/(1+t*t),2*t/(1+t*t))
def rotate(p,t):
    c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
    return c*p[0]-s*p[1],s*p[0]+c*p[1]
def core(P):
    Q=P[:];m=len(P)
    for i in range(m):Q=clip(Q,P[i-1],P[(i+1)%m])
    return Q
def caps(P,W):
    m=len(P);n=0
    for i,j in combinations(range(m),2):
        signs=[det(P[i],P[j],p) for p,w in W]
        if 0 in signs:return False,n
        mass=sum((w for s,(p,w) in zip(signs,W) if s<0),F(0))
        if mass!=max(0,min(j-i-2,m-4)):return False,n
        n+=1
    return True,n
def old_init(P):
    C=core(P);p=avg(C);q=mix(p,C[0],F(1,9))
    W=[(p,F(1,3)),(q,F(2,3))]
    assert caps(P,W)[0]
    return W
def fine(P,S,e,mode,seed):
    m=len(P);A=[];B=[];Q=[];groups=[]
    for i,p in enumerate(P):
        U,V=sub(P[i-1],p),sub(P[(i+1)%m],p)
        c=F((seed+3*i)%5+1,3);d=F((seed+7*i)%7+1,4)
        # deterministic, nontrivial independent perturbation constants
        h=F((seed+11*i)%5-2,7);k=F((seed+13*i)%7-3,6)
        if i not in S:
            a=p if mode!='affine' else add(p,mul(e,add(mul(h,U),mul(k,V))))
            b=a
        elif mode=='edge':
            a=mix(p,P[i-1],e);b=mix(p,P[(i+1)%m],e)
        elif mode=='circle':
            a=rotate(p,-e*c);b=rotate(p,e*d)
        else:
            a=add(p,mul(e,add(mul(h,U),mul(k,V))))
            b=add(a,mul(e,sub(mul(c,V),mul(d,U))))
            assert sub(b,a)==mul(e,sub(mul(c,V),mul(d,U)))
        A.append(a);B.append(b);groups.append((len(Q),len(Q)+int(i in S)))
        Q.append(a)
        if i in S:Q.append(b)
    return Q,A,B,groups
def run(P,W,S,mode,seed):
    m=len(P)
    for step in range(5,150):
        e=F(1,2**step);Q,A,B,groups=fine(P,S,e,mode,seed);n=len(Q)
        # Verify actual strict convexity and retention of every old sign.
        if any(det(*T)<=0 for T in combinations(Q,3)):continue
        if any(det(Q[i],Q[(i+1)%n],p)<=0 for i in range(n) for p,w in W):continue
        if any(det(Q[i-1],Q[(i+1)%n],p)<=0 for i in range(n) for p,w in W):continue
        good=True;retained=0
        for i,j in combinations(range(m),2):
            for u in set(groups[i]):
                for v in set(groups[j]):
                    for p,w in W:
                        if det(P[i],P[j],p)*det(Q[u],Q[v],p)<=0:good=False;break
                        retained+=1
        if not good:continue
        X=[];switch=0;longcap=0
        for i in sorted(S):
            l=(i-1)%m;r=(i+1)%m
            E=meet(A[i],A[r],B[l],B[i])
            if i-1 in S or l in S:
                R=meet(A[i],A[r],A[l],B[i])
            else:R=E
            # Exact rational moves: forward on the right ear chord, then
            # toward a retained strict old representative on its core side.
            J=mix(R,A[r],e*e)
            p=mix(J,W[0][0],e**4)
            if any(det(Q[j],Q[(j+1)%n],p)<=0 or det(Q[j-1],Q[(j+1)%n],p)<=0 for j in range(n)):
                good=False;break
            if l in S:
                if det(A[l],B[i],p)<=0:good=False;break
                longcap+=1
                assert det(A[l],B[i],E)<0
            if r in S:
                if det(A[i],B[r],p)>=0:good=False;break
                longcap+=1
                assert det(A[i],B[r],R)<0
            for j in range(m):
                if j in (l,i,r):continue
                for q in {A[j],B[j]}:
                    if not(det(A[i],q,p)<0 and det(B[i],q,p)>0):good=False;break
                    switch+=2
            if not good:break
            X.append((p,F(1)))
        if not good:continue
        Z=W+X
        ok,c= caps(Q,Z)
        if not ok:continue
        assert len(set(p for p,w in Z))==len(Z)
        assert sum(w for p,w in Z)==n-4
        Tcount=0
        for i,j,k in combinations(range(n),3):
            es=sum((b-a)%n in (1,n-1) for a,b in ((i,j),(j,k),(i,k)))
            z=sum((w for p,w in Z if min(det(Q[i],Q[j],p),det(Q[j],Q[k],p),det(Q[k],Q[i],p))>0),F(0))
            assert z==2-es
            Tcount+=len(Z)
        return Q,Z,dict(m=m,n=n,splits=len(S),step=step,retained=retained,cap_checks=c,triangle_checks=Tcount,switch=switch,longcaps=longcap,triples=n*(n-1)*(n-2)//6)
    raise AssertionError((m,S,mode))
def main():
    P0=[(F(x),F(x*x)) for x in (-3,-1,0,2,4)]
    P1=[circle(F(t)) for t in ("-3","-1","-1/4","1/2","2")]
    bases=[(P0,old_init(P0)),(P1,old_init(P1))]
    H=Counter();hist=Counter();examples=[]
    def check(P,W,S,mode,seed):
        Q,Z,C=run(P,W,S,mode,seed)
        H.update(C);H['banks']+=1;H['max_step']=max(H['max_step'],C['step'])
        hist[mode]+=1
        return Q,Z
    for bi,(P,W) in enumerate(bases):
        for mask in range(1,1<<len(P)):
            S={i for i in range(len(P)) if mask>>i&1}
            check(P,W,S,'edge',mask)
            check(P,W,S,'affine',mask+bi)
            if bi==1:check(P,W,S,'circle',mask+17)
    # Deep binary refinements with nonuniform subsets and all adjacent-pair cases.
    for bi,(P,W) in enumerate(bases):
        modes=['affine','edge','affine'] if bi==0 else ['circle','circle','circle']
        for level,mode in enumerate(modes):
            S={i for i in range(len(P)) if (i+level)%3!=1}
            if level==1:S=set(range(len(P)))
            P,W=check(P,W,S,mode,19+level+3*bi)
            examples.append({'base':bi,'level':level,'size':len(P),'support':len(W),'max_coord_bits':max(max(q.numerator.bit_length(),q.denominator.bit_length()) for p in P for q in p)})
    print(json.dumps({'totals':dict(H),'modes':dict(hist),'iterations':examples},sort_keys=True))
if __name__=='__main__':main()
