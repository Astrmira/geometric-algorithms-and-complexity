from fractions import Fraction as F
for d in range(4,12):
    D=4**d
    B=4096*D*D
    e=F(2,B-1)
    assert F(1,16)-e>=F(1,17)
    assert F(2,3)+F(1,8*16**2)<F(68,100)
    assert (F(64,100)-F(1,B**2)-F(34,B))*256>=100
    assert (1+F(1,B**2))/(F(100,17)-F(34,B))<F(18,100)
    assert (1+F(1,B**2)+F(34,B)*F(18,100))*17**2<=400
    assert 400*(e/8+e*e)+F(34,B)*F(18,100)+F(1,B**2)<F(200,B)
    assert F(200,B)*F(4*D,3)**2+F(1,4)<2
    assert F(100,256)*9>2
    l=(d+1)//2
    def digit(s,base):return sum((s>>a&1)*base**a for a in range(d))
    parents=[(i,digit(u,B)+B**i//16) for i in range(l,d+1) for u in range(0,2**d,2<<i)]
    count=0
    for i,x in parents:
        for j,y in parents:
            if i==j and x!=y:assert abs(x-y)>=B**i
            if i<j:
                assert abs(x-y)*17>=B**j
                assert abs(F((y-x+B**j//2)%B**j-B**j//2,B**j)-F(1,16))<=e
                count+=1
    n=0
    for h in range(l,d):
        for H in range(h+1,d+1):
            seen=set()
            for prefix in range(0,2**h,2):
                w=prefix<<(d-h)
                for tail in range(0,2**(H-h),2):
                    s=w+(tail<<(d-H))
                    assert s not in seen and 3*(digit(s,4)-digit(w,4))<4**(d-h)
                    seen.add(s)
            assert len(seen)==2**(h-1)*2**(H-h-1)
            n+=len(seen)
    print(d,len(parents),count,n)
