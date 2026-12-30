"""三列和四列有限熵检验，核对条件归一化、一步增量和共同分支。"""
from collections import defaultdict
from itertools import product
from math import fsum, log, prod


def scale(d):
    z=fsum(d.values())
    return {k:v/z for k,v in d.items()}


def merge(p,read):
    q=defaultdict(float)
    for x,v in p.items():
        q[read(x)]+=v
    return dict(q)


def div(p,q):
    return fsum(v*log(v/q[k]) for k,v in p.items())


def check(n):
    b=1.94007526274943
    l=b/3
    r=1-l
    c=r if n==4 else 2-5*b/6
    weights=[r]*3+[l]*3+([1-2*r,2*r] if n==4 else [2*r])
    tab=[(x,u) for x in product(range(3),repeat=n) for u in (-2,0,2)
         if (x[0]+2*x[1]+x[-1]-u)%7!=1]
    def f(x):return sum(x[:3])-(x[3] if n==4 else 0)
    def obs(z):
        x,u=z
        return x[:3]+tuple(a-u for a in x[:3])+((x[3],x[3]-u) if n==4 else (u,))
    def labels(z):return tuple(i%2 for i in z[0])
    def outputs(p):
        return [merge(p,lambda z:obs(z)[i]) for i in range(len(weights))]
    def h(p):
        return -fsum(t*log(t) for t in p.values())
    def obj(p):
        x=merge(p,lambda z:z[0])
        return b*h(p)+(1-c)*h(merge(x,f))-(b-c)*h(x)-fsum(w*h(v) for w,v in zip(weights,outputs(p)))
    def step(a):
        values={z:prod(d[x]**(w/b) for d,x,w in zip(a,obs(z),weights)) for z in tab}
        flat=merge(values,lambda z:z[0])
        mid=merge({x:d**(b/c) for x,d in flat.items()},f)
        top={j:d**c for j,d in mid.items()}
        m=scale(top)
        q={(x,u):v/flat[x]*flat[x]**(b/c)/mid[f(x)]*m[f(x)] for (x,u),v in values.items()}
        assert abs(fsum(q.values())-1)<1e-13
        return log(fsum(top.values())),q

    for seed in range(5):
        p=scale({z:1+(i*i+seed*i)%13 for i,z in enumerate(tab)})
        a=outputs(p)
        # 逐步更新，分别核对三个条件层和全部读数的变化。
        for _ in range(3):
            u,q=step(a)
            anew=outputs(q)
            v,s=step(anew)
            gain=fsum(w*div(i,j) for w,i,j in zip(weights,anew,a))
            assert abs(obj(q)-u-gain)<1e-12
            dx=div(merge(q,lambda z:z[0]),merge(s,lambda z:z[0]))
            df=div(merge(q,lambda z:f(z[0])),merge(s,lambda z:f(z[0])))
            assert abs(v-u-gain-(1-c)*df-(c-b)*dx-b*div(q,s))<1e-12 and v>=u-1e-12
            a=anew
        groups=merge(p,labels)
        cond=[(mass,scale({z:t for z,t in p.items() if labels(z)==i})) for i,mass in groups.items()]
        def info(read):
            return h(merge(p,read))-fsum(d*h(merge(v,read)) for d,v in cond)
        delta=fsum(d*obj(v) for d,v in cond)-obj(p)
        cost=fsum(w*info(lambda z:obs(z)[i]) for i,w in enumerate(weights))
        assert abs(delta-cost+c*h(groups)+(1-c)*info(lambda z:f(z[0])))<1e-12
        assert delta>=-1e-12
    print('槽数',n,'联合表项',len(tab),'条件归一化、增量与共同分支数值比较通过')


if __name__=='__main__':
    check(3)
    check(4)
