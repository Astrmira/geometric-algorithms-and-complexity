from fractions import Fraction as F
r=F(1,2048);t=F(1,1024)
assert 33*33*r<F(54,100) and 1024*r*r<F(1,1000) and 33*r<F(17,1000)
assert (1-33*33*r)/32>F(1,128) and (1+33*33*r+1024*r*r)*32<64
assert (1-33*r)/32>F(1,64) and (1+33*r)*32*33<1100
assert 34**2*t*t<1
assert 34*1100*t*t*r<F(1,256) and 34*1024*t*t*r<F(1,128)
bounds=[
 (F(1,2)*(1-64*t*t)-1100*t*t*r,34*(2+64*t*t)+1100*t*t*r),
 (F(1,128)-34*1100*t*t*r,128+34*1100*t*t*r+1024*t*t*r*r),
 ((F(1,64)-34*1024*t*t*r)/1024,2200+34*1024*t*t*r),
 (F(1,1024**3),2048)]
assert all(F(1,2**32)<=x<y<=2**12 for x,y in bounds)
assert 2**48*F(1,2**32)>4*2**12
assert 4*(96//10+1)==40
N=0
for p in (181,191,251,521):
    for k in range(2,(p+1)//2):
        for d in (-k,k):
            ns=0
            for s in range(3,p-1-k):
                if (s+k)%2 != int(d<0):continue
                i,j=(s+k,s) if d>0 else (s,s+k)
                e,f=(i,j-2) if d>0 else (i-2,j)
                assert (i-j-d)%p==0 and (e-f-d)%p!=0
                assert (j%2==1 if d>0 else i%2==0)==(k%2==1)
                ns+=1
            assert ns>=43
            N+=ns
print('uniform coefficient bounds passed; paired indices',N)
