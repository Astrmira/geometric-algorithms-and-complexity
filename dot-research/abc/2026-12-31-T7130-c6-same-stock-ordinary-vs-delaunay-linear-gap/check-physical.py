from itertools import combinations
from functools import lru_cache
from random import Random
import json
def poly(a=0,e=0):return {e:a} if a else {}
def add(*A):
    B={}
    for a in A:
        for e,c in a.items():B[e]=B.get(e,0)+c
    return {e:c for e,c in B.items() if c}
def scale(a,k):return {e:c*k for e,c in a.items() if c*k}
def mul(*A):
    B={0:1}
    for a in A:
        C={}
        for x,u in B.items():
            for y,v in a.items():C[x+y]=C.get(x+y,0)+u*v
        B={e:c for e,c in C.items() if c}
    return B
one=poly(1)
def leading(a):
    assert a
    e=min(a);return e,a[e]
def det(A):
    n=len(A)
    @lru_cache(None)
    def D(i,cols):
        if i==n:return one
        out={}
        for j,c in enumerate(cols):
            if not A[i][c]:continue
            out=add(out,scale(mul(A[i][c],D(i+1,cols[:j]+cols[j+1:])),(-1)**j))
        return out
    return D(0,tuple(range(n)))
def stock(m):
    N=m**3;K=4*N*N+1;delta=lambda i:K*i+i*i;L=100*(1+delta(N-1))
    digits=lambda i:(i//(m*m),(i//m)%m,i%m)
    number=lambda H,r,j:H*m*m+r*m+j
    @lru_cache(None)
    def tw(i):
        H,r,j=digits(i)
        t=add(poly(j,L),poly(r,L*(2*m-1)),poly(H,L*(2*m*m-1)))
        w=poly(1,4*L*(i+1)+2*delta(i));dt=add(one,mul(t,t));dw=add(one,mul(w,w))
        return t,w,dt,dw
    def rows(i,d,raw=False):
        t,w,dt,dw=tw(i);t2=mul(t,t);w2=mul(w,w)
        if d==4:
            if raw:return [mul(dt,dw),scale(mul(w,dt),2),mul(add(one,scale(t2,-1)),dw),scale(mul(t,dw),2)]
            return [dw,mul(t,dw),mul(t2,dw),scale(mul(w,dt),2)]
        dw2=mul(dw,dw)
        if raw:
            return [mul(dt,dw2),scale(mul(w,dt,dw),2),mul(add(one,scale(t2,-1)),dw2),scale(mul(t,dw2),2),scale(mul(w2,dt),4)]
            # last col subtracted constant, as permitted determinant column operation
        return [dw2,mul(t,dw2),mul(t2,dw2),scale(mul(w,dt,dw),2),scale(mul(w2,dt),4)]
    def tc(J):
        cost=0;coef=1
        for i,j in combinations(J,2):
            a,b=digits(i),digits(j)
            for p,d in [(2,1),(1,m),(0,m*m)]:
                if a[p]!=b[p]:cost+=d;coef*=b[p]-a[p];break
        return cost,coef
    def pred(I):
        if len(I)==4:
            terms=[]
            for s,i in enumerate(I):
                c,v=tc(I[:s]+I[s+1:]);e=L+2*(L*(2*i+c)+delta(i))
                terms.append((e,2*(-1)**(s+3)*v))
        else:
            terms=[]
            for s,t in combinations(range(5),2):
                i,k=I[s],I[t];c,v=tc(tuple(x for z,x in enumerate(I) if z not in (s,t)))
                e=9*L+2*(L*(4*i+2*k+c)+2*delta(i)+delta(k))
                terms.append((e,8*(-1)**(s+t)*v))
        terms.sort();assert terms[0][0]<terms[1][0]
        return terms[0]
    def powerpoly(i,a,b):
        ti,wi,di,ei=tw(i);tb,wb,db,eb=tw(b);ta,wa,da,ea=tw(a)
        return add(scale(mul(wi,wi,ea,ea,di,db),4),
                   scale(mul(wa,wi,ea,ei,di,db),-8),
                   scale(mul(wa,wa,add(ti,scale(tb,-1)),add(ti,scale(tb,-1)),ei,ei),16))
    return N,number,digits,rows,pred,powerpoly
def audit_shapes():
    m=1000;N,num,dig,row,pred,power=stock(m)
    cases=[
       ([[10,10,10],[10,10,20],[10,10,30],[10,10,40]],2,1),
       ([[10,10,10],[10,10,20],[10,20,10],[10,20,20]],2,-1),
       ([[10,20,10],[10,30,10],[20,10,10],[20,30,10]],1,1),
       ([[10,10,10],[10,10,20],[10,20,20],[10,30,10]],2,-1),
       ([[10,20,10],[10,30,10],[20,30,10],[30,10,10]],1,1),
       ([[10,10,10],[20,20,20],[30,30,30],[40,40,40]],2,1),
       ([[10,10,10],[10,20,30],[20,30,20],[40,10,10]],2,1),
    ]
    # use direct cost only to pick one valid outsider for extra arbitrary shape cases
    R=Random(912)
    for _ in range(5):
        P=sorted(R.sample([(h,r,j) for h in [10,20,30,40,50] for r in [10,20,30,40,50] for j in [10,20,30,40,50]],4))
        I=tuple(map(lambda p:num(*p),P));A=pred(I)[1];found=None
        for k,d in [(2,1),(2,-1),(1,1)]:
            p=list(P[0]);p[k]+=d;u=num(*p);F5=tuple(sorted(I+(u,)))
            if pred(F5)[1]*A*(-1)**F5.index(u)<0:found=(k,d);break
        assert found is not None
        cases.append((P,*found))
    affine=lift=raws=negative=coeff=0;termmax=0;exmax=0;D_safe=1;allcoef=0
    for idx,(P,k,d) in enumerate(cases):
        I=tuple(num(*p) for p in P);p=list(P[0]);p[k]+=d;u=num(*p);J=tuple(sorted(I+(u,)))
        s=[]
        for A in (I,J):
            exact=det([row(i,len(A)) for i in A]);e,c=leading(exact)
            assert (e,c)==pred(A),(P,k,d,A,leading(exact),pred(A));s.append(c)
            if len(A)==4:affine+=1
            else:lift+=1
            coeff+=1;termmax=max(termmax,len(exact));exmax=max(exmax,e.bit_length())
            su=sum(abs(v) for v in exact.values());D_safe=max(D_safe,1+su//abs(c));allcoef+=su
            # direct original x,y,z,(norm²−1) columns, before transform, two independent controls
            if idx in [0,2]:
                actual=det([row(i,len(A),True) for i in A]);ee,cc=leading(actual)
                assert ee==e and cc==4*c;raws+=1;termmax=max(termmax,len(actual))
                su=sum(abs(v) for v in actual.values());D_safe=max(D_safe,1+su//abs(cc))
        assert s[0]*s[1]*(-1)**J.index(u)<0
        negative+=1
        print(json.dumps(dict(case=idx,shape=P,outsider_digit=k,outsider_shift=d,strict_inside=True,
              affine_negative=s[0]<0,lift_negative=s[1]<0),sort_keys=True),flush=True)
    print(json.dumps(dict(kind='literal_sparse_det',affine=affine,lift=lift,raw_coordinate_det=raws,
             exact_leading_coefficient_matches=coeff,negative_outsiders=negative,max_polynomial_terms=termmax,
             max_leading_exponent_bits=exmax,integer_D_safe_for_all_finite_controls=D_safe),sort_keys=True),flush=True)
def audit_paths():
    m=4;N,num,dig,row,pred,powpoly=stock(m);R=Random(913)
    pairs=list(combinations(range(m),2));paths=list(__import__('itertools').product(pairs,repeat=3));R.shuffle(paths)
    powchecks=inc=exc=termmax=0;Dsafe=1
    for (h,H),(r,R),(j,J) in paths[:8]:
        path=(num(h,r,j),num(h,r,J),num(h,R,J),num(H,R,J));a,b=path[0],path[-1]
        for i in range(N):
            p=powpoly(i,a,b);e,c=leading(p)
            assert (c<0)==(i in path)
            inc+=i in path;exc+=i not in path;powchecks+=1;termmax=max(termmax,len(p))
            Dsafe=max(Dsafe,1+sum(abs(v) for v in p.values())//abs(c))
    print(json.dumps(dict(kind='literal_ordinary_path_powers',m=m,paths=8,powers=powchecks,
          strict_hits=inc,strict_outsiders=exc,max_polynomial_terms=termmax,
          integer_D_safe_for_all_finite_controls=Dsafe),sort_keys=True),flush=True)
audit_shapes()
audit_paths()
