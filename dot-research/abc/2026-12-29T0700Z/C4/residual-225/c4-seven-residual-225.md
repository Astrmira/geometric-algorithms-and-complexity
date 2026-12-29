# Residual seven-point type: strict exclusion through G=9/4

**Restricted conclusion:** Both mirror classes 21/30 are impossible for g≤9/4=2.25. This improves the prior restricted result of 2.235, not the globally proved 2.12. The same geometry and labels from the base seven-point manuscript and `c4-seven-residual-2235.md` are used. Define fixed K=81/16, m=1−1/K, κ=p/t, 0<h=t²<1 and J=hr<r, etc.

## A=L: retain the positive third-site energy

As derived in the 2.235 proof,

    κ+C/κ < J(C−1)−2C,
    [1+(C−1)/K]κ+C/κ < m C(C−1)−2C.

The second inequality results from keeping κ in r<m C−κ/K. AM–GM gives

    2√(1/K+m/C) < m(C−1)−2.

For C≤49/10 the left decreases and the right increases, hence the inequality would hold at C=49/10. It does not: the exact squared gap between the left and right there is 24167/142884>0, and the right is positive there. Therefore C>49/10.

The relative metric bound supplies U²≤C−K(C−1)²/(K−1)². On C≥49/10 the right side decreases (differentiate the quadratic), and at C=49/10 it is 1/4−39/2500<1/4. Thus |U|<1/2. Using J<r<m C and C>2 in E=r+J(C−2)−2C+2tU, and t<1, we obtain

    E < m C(C−1)−2C+1 ≤ (K−1)²−2K+1 = 1889/256.

The last quadratic increases on [49/10,K]. Since κ+C/κ≥2√C the first inequality gives J>(2C+2√C)/(C−1). This equals 2√C/(√C−1), which decreases in C. Because C≤K, obtain J>18/5. Furthermore

    T1,L > h s − 2tU + C/s > J − 1 + 1 = J,

using s>r, t<1, |U|<1/2 and s<C. Consequently

    T1,L/(K E) > (18/5)/(K⋅1889/256)=8192/85005 > 9/100.

The exact difference from 9/100 is 10831/1700100>0. The **same** color A=L has the energy relation K≥1+ell(1+T1,L/(K T6,L))+K d0/T6,L, from the two actual metrics. Discard only the positive last term and use T6,L≤E. With eta=9/100 this gives K>1+(1+eta)(r+κ)/(s−r), hence

    r < m′ s − c′ κ < m′ C − c′ κ,
    m′=(K−1)/(K+eta),    c′=(1+eta)/(K+eta).

Combining with the first κ+C/κ inequality, applying AM–GM, and dividing by C,

    2√[(1+c′(C−1))/C] < m′(C−1)−2.

Here c′<1, so the left decreases in C and the right increases. At C=K the right is 39673/32976>0 and the squared difference (left squared minus right squared) is 212834375/9786749184>0. Contradiction. Every scalar comparison is strict by exact rational arithmetic and requires no additional shape hypothesis. The cancellation of the shared shear term in the 2.235 proof and the new positive third-energy term together exclude this coloring.

## A=H, B=L

Same simple relaxation as in the 2.235 proof, with omega=K, delta=K, κ relaxed to zero. The rational tensor Bernstein certificates remain positive on the entire closed cube for K=(9/4)². N has two leaves (minimum 478953/33800); P has eleven leaves of maximum depth nine (minimum 405026597889/4569760000). A separate direct rational collocation/inverse-Bernstein checker reproduces both minima, uses 240+2079 exact grid points, and independently tests the five scalar gaps/bounds in the A=L proof.

Run `node c4-seven-residual-225-replay.js` and `node c4-seven-residual-225-audit.js c4-seven-residual-225-result.json`. No conclusion for the global ratio above 2.12 is made here. The gap is specifically the hard orientation classes outside the residual mirrored type.
