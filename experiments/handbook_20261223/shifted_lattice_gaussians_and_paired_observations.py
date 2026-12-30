"""复核三列熵检验的参数、格点频率、联合投影与有限表。"""
from collections import defaultdict
from itertools import combinations, permutations, product
from fractions import Fraction as Q
from math import exp, fsum, log, pi, prod
from critical_rotation_and_support_weights import Jet, ONE, Interval, enclosed, SCALE


def determinant(matrix):
    n=len(matrix)
    return sum((-1)**sum(u>v for i,u in enumerate(p) for v in p[i+1:])*
               prod(matrix[i][j] for i,j in enumerate(p)) for p in permutations(range(n)))


def parameters():
    # 采用 1766 的临界根包围。这里重新包围三次方程，检查实际使用的余量。
    beta=enclosed("1.94007526274942999305","1.94007526274942999306")
    r=1-beta/3
    k=5*beta/6-1
    c=1-k

    def poly(t):
        return t*(2*r-1+t)*(5*r-t)-(1-t)*(2*k-t)*(3*r-t)

    t=enclosed("0.5414","0.5415")
    poly(Jet(t,[ONE])).d[0].positive()
    left,right=t.lo,t.hi
    for _ in range(100):
        mid=(left+right)//2
        e=poly(Interval(mid,mid))
        if e.lo>0:
            right=mid
        elif e.hi<0:
            left=mid
        else:
            break
    poly(Interval(left,left)).negative()
    poly(Interval(right,right)).positive()
    t=Interval(left,right)
    d=(2*r-1+t)/(beta-1)
    q=2*r/(5*r-t)
    a=1-(1-d)*q
    rho=(1-c*a)/(1+2*c*a)
    delta=1-rho
    f=3*(1+2*rho)
    alpha=(1-d)/3
    nu=beta*(1-d)*a/((1+2*c*a)*q)
    u=nu+f*alpha*alpha
    mu=f*alpha/3
    y=1+u-2*mu
    (r/c).inside("0.921","0.923")
    (c/r).inside("1.084","1.085")
    (c/r-Q(104,96)).positive()
    delta.inside("0.459","0.460")
    nu.inside("0.988","0.990")
    alpha.inside("0.245","0.246")
    f.inside("6.24","6.25")
    (u-1).positive()
    (y-1).positive()
    (1-rho*rho-Q(7,10)).positive()
    (1-mu*mu/u-Q(4,5)).positive()
    (rho-mu*mu/u).positive()
    (delta*2*Q(107,100)-Q(98,100)).positive()
    (delta*Q(2,3)*Q(107,100)-Q(33,100)).negative()
    (delta*(2-Q(107,300))-Q(75,100)).positive()
    h=[1-mu,rho-mu,rho-mu]
    block=[[(1 if i==j else rho)-h[i]*h[j]/y for j in range(3)] for i in range(3)]
    for i in range(3):
        (block[i][i]-Q(4,5)).positive()
        block[i][i]-=Q(33,100)
    for n in range(1,4):
        determinant([row[:n] for row in block[:n]]).positive()
    print('参数区间、频率分离及差读数条件协方差通过，二次型界',r/c)
    return [float(Q(x.lo+x.hi,2*SCALE)) for x in (beta,rho,nu,alpha)]


def check_maps():
    # 首三个原位、三个差及平移，给出两份独立抽取中的对应行。
    def base(n,i):
        return [int(i==j) for j in range(n)]
    def sub(x,y):
        return [a-b for a,b in zip(x,y)]
    def seven(xs,u):
        return xs+[sub(x,u) for x in xs]+[u]
    def valid(a,b):
        return any(abs(a[i]*b[j]-a[j]*b[i])==1 for i,j in combinations(range(len(a)),2))
    def rows(n):
        e=[base(n,i) for i in range(n)]
        if n==4:
            w=seven(e[:3],e[3])
            return w,w
        if n==5:
            return seven(e[:3],e[3]),seven(e[:3],e[4])
        def side(o):
            return seven([e[o],e[o+1],sub(sub(e[0],e[o]),e[o+1])],e[o+2])
        return side(1),side(4)
    count=0
    for n in (4,5,7):
        a,b=rows(n)
        for i,j in product(range(7),repeat=2):
            if i==j and (n==4 or (i<3 and n==5)):
                assert a[i]==b[j]
            else:
                assert valid(a[i],b[j])
            count+=1
    assert all(valid(row,[1,1,1,0]) for row in rows(4)[0])
    print('同一记录、指定三列、指定总和的读数对及幺模子式通过',count+7)


def entropy(values):
    return -fsum(t*log(t) for t in values if t>0)


def grid_sample(vals,t,phases):
    # 此处仅为双精度有限样例，指数符号的一般证明在正文。
    beta,rho,nu,alpha=vals
    r=1-beta/3
    c=2-5*beta/6
    k=1-c
    g=pi*pi/t
    u=range(-9,10)
    axes=[range(-7,8)]*3
    xs=list(product(*axes))
    left=defaultdict(float)
    right=defaultdict(float)
    yi=[defaultdict(float) for _ in range(3)]
    xi=[defaultdict(float) for _ in range(3)]
    hist=defaultdict(float)
    total=[]
    hterms=[]
    for x in xs:
        z=[a+b for a,b in zip(x,phases)]
        s=sum(z)
        f=sum(x)
        v=g*(sum(a*a for a in z)-rho*s*s/(1+2*rho))/(1-rho)
        weights=[exp(-v-g*(qq-alpha*s)**2/nu) for qq in u]
        a=fsum(weights)
        left[f]+=a
        right[x]+=a
        total.append(a)
        for i in range(3):
            xi[i][x[i]]+=a
        for q,w in zip(u,weights):
            hist[q]+=w
            for i in range(3):
                yi[i][x[i]-q]+=w
            if w>0:
                hterms.append(-w*log(w))
    mass=fsum(total)
    def hh(tab):return entropy(x/mass for x in tab.values())
    full=log(mass)+fsum(hterms)/mass
    v=fsum([beta*full,k*hh(left),-(beta-c)*hh(right),-2*r*hh(hist),
            *[-r*hh(x) for x in xi],*[-beta/3*hh(y) for y in yi]])
    return v


def check_grid(vals):
    for t in (8,12,18):
        p=grid_sample(vals,t,[0.,0.,0.])
        q=grid_sample(vals,t,[0.,1/3,-1/3])
        assert p<q<0
        print('格点参数',t,'同相及错位两个有限样例的熵差',format(p,'.8g'),format(q,'.8g'))


if __name__=='__main__':
    data=parameters()
    check_maps()
    check_grid(data)
