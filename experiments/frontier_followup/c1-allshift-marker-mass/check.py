# Exact inequalities for the finite union bound and recursive overhead.
# (1-1/D)^D <= 1/2 by Bernoulli on (1+1/(D-1))^D.
# K=100D² therefore gives a failure bound <= 2^(-100D) per event.
for D in range(2,701):
    assert D**12 * 2**(3*(D-1)) < 2**(100*D)
    assert (D-1)**D * 2 <= D**D
    K=100*D*D
    assert (K+1).bit_length() <= 2*D.bit_length()+9
print('699 simultaneous finite sampling bounds and marker-index overhead checks')
