"""Exact roster extraction and interval constants."""
from fractions import Fraction as F
for d in range(13,50):
    M=1<<d
    for w in (32,64,1024):
        assert (M//2)%w==0 and (M//2//w)%2==0
        assert M//4+w//2+3<M//2
        assert [s<M//w for s in (0,M//1024,M//64)]=={32:[True]*3,64:[True,True,False],1024:[True,False,False]}[w]
for w in range(16,10001):
    assert (w-1)**2 -16>F(w*w,2) and (w+1)**2<=4*w*w
    assert F(1,4)-F(4,w*w)>F(1,5)
    assert F((16*w)**2,8)-F(1,4)>10*w*w
print('PASS 37 dyadic depths; 9985 widths; advantage bound, release ratio and interior guards')
