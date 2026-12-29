"""核验 2081 至 2082 的人数增长、弦高、二进读数以及速度乘积。"""
from bisect import bisect_left,bisect_right
from fractions import Fraction as F
from itertools import product
from random import Random


def log_floor(x,b):
    assert x>0 and b>=2
    w=F(1)
    power=0
    while w>x:
        w/=b
        power-=1
    while w*b<=x:
        w*=b
        power+=1
    return power


def local_test(times,extra,scale,stretch,cap,ratio):
    # 取每个输入的真实大、小区间，并核对其所在的宽档。
    q=len(times)
    large=(times[-1]-times[0])*scale
    step=F(large,4*ratio)
    full=sorted([scale*t for t in times]+extra)
    assert all(times[i+cap]-times[i]>4*step/scale for i in range(q-cap))
    def count(p,r):
        return bisect_right(full,p+r)-bisect_left(full,p-r)
    small=[count(t*scale,step) for t in times]
    assert sum(small)<=cap*len(full)
    k=16*stretch*ratio
    i=log_floor(large,k)
    bad=0
    for p,length in zip(times,small):
        x=p*scale
        total=count(x,2*stretch*large)
        if cap*total**2<q*max(cap,length)**2:
            bad+=1
            continue
        assert cap*count(x,k**(i+2))**2>=q*max(cap,count(x,F(k)**(i-1)))**2
    assert bad*bad<=cap*q
    return bad


def chord(a,b,c,z,x0,y0,rho,lo,t,hi):
    # 参数二次式分别求弦插值与中点导数。
    x1=a+b+c
    x2=-z*rho
    y1=a*a-b*b-c*c
    y2=-(a-b-c)*z*rho
    x=lambda u:x0+(x1+x2*u)*u
    y=lambda u:y0+(y1+y2*u)*u
    vx=x1+(hi+lo)*x2
    vy=y1+(hi+lo)*y2
    assert vx>0 and x(lo)<x(t)<x(hi)
    direct=y(lo)+(x(t)-x(lo))*(y(hi)-y(lo))/(x(hi)-x(lo))-y(t)
    value=(vx*y2-vy*x2)/vx*(t-lo)*(hi-t)
    assert direct==value and vx*y2-vy*x2==2*b*c*z*rho
    h=b*c*z*rho*(t-lo)*(hi-t)/a
    assert h/6<=direct<=6*h
    return direct


def binary_test(q,ratio,C,base):
    # 在严格凸运动 (t,t²) 上，二进点在所有指定内外弦的交错区间中。
    a=(q+3)//4-1
    d=3*q//4-1
    k=128*C*C
    first=a+(d-a)//3
    last=first+(d-a)//k
    gap=(last-first)//4
    assert gap>0
    n=0
    for t in range(first+gap,last-gap+1):
        h=F(base)*(t-a)*(d-t)
        l=log_floor(h/(4*C),2)
        y=F(2)**l
        assert h/(8*C)<=y<=h/(4*C)
        assert C*(t-first)*(last-t)*base<y<h/C
        assert F((q-1)**2,ratio**2)*base<=h<=(q-1)**2*base
        n+=1
    return n


def main():
    rng=Random(2081)
    cases=0
    bad=0
    for q,scale,stretch,cap in product((20,33,48,65),(1,7),(1,3),(1,4)):
        times=[(j//cap)*9+(j%cap) for j in range(q)]
        ratio=(times[-1]-times[0])//5+1
        extra=[0]*300+[rng.randrange(-300,500) for _ in range(30)]
        bad+=local_test(times,extra,scale,stretch,cap,ratio)
        cases+=1
    assert bad>0
    print(f"局部人数增长与宽档核验通过，共 {cases} 组，包含 {bad} 次被略去的读数。")
    n=0
    for a,b,c,z,t in product((17,65,700),(1,2,4),(1,3),(1,3,7),range(1,21)):
        chord(a,b,c,z,3,7,F(1,1024),-2,t,22)
        n+=1
    print(f"四份速度的乘积与二次弦插值核验通过，共 {n} 组。")
    m=sum(binary_test(819201,1638402,c,F(1,d)) for c,d in product((1,2,3),(1,4,11)))
    print(f"内外弦与二进深度记录核验通过，共 {m} 处。")


if __name__=="__main__":
    main()
