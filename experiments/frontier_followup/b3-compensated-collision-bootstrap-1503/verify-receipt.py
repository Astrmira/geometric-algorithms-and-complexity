"""Check the published final run receipt without imposing timings or minor float text."""
import math, sys
L=sys.stdin.read().splitlines()
def line(prefix):
    a=[x for x in L if x.startswith(prefix)]
    assert len(a)==1,(prefix,a)
    return a[0].split()
assert line('COLL ') == ['COLL','1503/1000','6371/10000','34','13','71550']
assert line('SCHEDULE-LENGTH ') == ['SCHEDULE-LENGTH','27530','SHA256','a8987c153ab05f9d493731b2b07a09911496a4dbe6b9dfeb4b2e712253fdb1ad']
assert len([x for x in L if x.startswith('STAGE ')])==33
assert math.isclose(float(line('STAGE 33 ')[2]),.511428785,abs_tol=1e-9)
assert line('INVARIANT ')[1]=='820'
assert float(line('INVARIANT ')[2])>1.21e-5
assert line('c=1.503 exact high-basin bootstrap; C SHA256 ')[-1]=='1091ec08c9a5db2d8daa4e5b5fe1846ea82d772a1810e6e5477d5d0a0bbef0b6'
print('Exact fitted overlap, pinned schedule, all stages, strict invariant and fixed terminal law confirmed.')
