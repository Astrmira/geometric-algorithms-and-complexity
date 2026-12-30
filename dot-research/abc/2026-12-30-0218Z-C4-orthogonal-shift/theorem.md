# Orthogonal reciprocal-shift two-child cut using the existing C4 variables

## Exact identity

The original C4 angular checker uses geometric mean coordinates and the two endpoint maps that are reciprocal diagonal scalings, up to harmless common scales and rotations (05-seven-lower.tex, "The linear comparisons"). In unaligned principal coordinates, let F_+ and F_- be the strictly increasing projective angle lifts (pi-normalized, real-periodic lifts with F(x+1)=F(x)+1) of the two reciprocal scalings. Choosing the usual lifts fixing the coordinate principal directions, the quarter-turn relation is exact:
    
    F_+(x+1/2)=F_-(x)+1/2.
    F_-(x+1/2)=F_+(x)+1/2.

This follows either by applying the quarter-turn to the two axis scalings, or from Q^{-1}=J^T Q J for determinant-one forms. If x0 is the shared projection-cut direction before alignment, the aligned lifts f_±(theta)=F_±(x0+theta)-F_±(x0) satisfy

    f_+(theta+1/2)=f_-(theta)+z,
    f_-(theta+1/2)=f_+(theta)+1-z,
    z=1/2+F_-(x0)-F_+(x0)=f_+(1/2).

The existing checker introduces two nonnegative shift variables s_+,s_- (indices 84,85 for eight sites) with raw displacements D_+=theta_+-theta_0+1-s_+, D_-=theta_--theta_0+1-s_-. Thus for the true geometric lifts

    1-s_+=F_+(x0)-x0,
    1-s_-=F_-(x0)-x0,
    z=1/2+s_+-s_-.

This uses precisely the two rotation constants already in the base physical proof. No new variable, nonlinear arithmetic, nor numerical approximation is required. It is a necessary condition for the actual choice of physical alignment shifts; the base relaxed LP may also allow spurious shift assignments, which this stronger condition eliminates.

As a corollary H(theta)=f_+(theta)+f_-(theta)-2theta is *exactly half-periodic*, H(theta+1/2)=H(theta). The previous folded-sign lemma is compatible with this identity.

## Exact two-child branch for arbitrary known directed arc

Let two direction indices i,j have known strict common projective order (e.g. triangle-order transitive closure), and set k=0 if i<j in angle order, k=1 if i>j. Write

    U = theta_{0,j}-theta_{0,i}+k-1/2,
    V = theta_{+,j}-theta_{-,i}+k-1/2-s_+ + s_-.

Then monotonicity of the plus lift and the orthogonal-shift identity show that U and V have the same sign, including zero. Indeed compare theta_{0,j}+k with theta_{0,i}+1/2; their plus images are theta_{+,j}+k and theta_{-,i}+z, respectively. The covering disjunction is merely

    (U<=0 AND V<=0) OR (U>=0 AND V>=0).

Both children are homogeneous rational linear rows in the existing coordinates. A candidate with U*V<0 triggers this branch. All known direction pairs can be used, not only those sharing a point or the pivot; the reverse directed arc is valid as well. Exact equality U=0 entails V=0, so using weak inequalities preserves complete coverage. No prefix is needed for these two children; they are opposite half cones.

Eliminating the shared z from two different directed arc comparisons also gives a three-way linear disjunction, but the existing s_+,s_- make that unnecessary. Comparing a directed arc and its reverse proves the earlier half-period sum sign law for *every* corresponding three-frame arc length, not just absolute angles relative to the pivot. Similarly the endpoint slope-sum/side law applies to any arc by re-aligning the common first direction as a new cut.

## Independent controls

The supplied independent replay uses 80 rational reciprocal diagonal metric banks with arbitrary rational choices of the projection cut, not just cuts on a principal axis. It compares exact rational alternating-arctangent intervals for the existing shift expression z with the direct Cholesky horizontal-slope expression z=1/2+atan(b)/pi, where the rotated Q offdiagonal is b=t*(1/lambda-lambda)/(1+t²) for cut slope t and diagonal slope factor lambda. All 80 pass. Across actual directed arcs it verifies 67,988 strict simultaneous U,V signs (197 within 1/1000 of threshold), 2,330 exact orthogonal zero controls, 67,988 corresponding half/side arc comparisons, and 2,330 half-period H equalities, with rigorous interval arithmetic; all pass.

A nonreciprocal negative control uses actual triangular maps p=m+1,q=4m-1 (same as the prior independence control). For middle directions with slopes -4/5 and +4/5, the short directed arc forces z to exceed about .76418, while the reverse long arc forces z below about .69863. The exact rational angle intervals show a strictly positive contradiction gap >.06. Both maps are actual orientation-preserving cut-fixed projective maps, but are not a valid reciprocal pair. Thus the two-child condition constrains the specific reciprocal-midpoint relation beyond mere projective compatibility.

## Pilot and limitations

On the class-3 G=11 base angle-relaxation samples, all 12 have an invalid U,V sign combination with the actual *existing shift coordinates*; median strongest minimum violation 0.0640, maximum 0.0774. All 54 positive-margin samples from 160 tightened prior G=10 leaf regions at G=11 likewise violate a two-child comparison, median 0.03615 and maximum 0.06612. The underlying comparable-direction bank has 724 directed pairs. This is numerical branch-selection evidence, not a proof of a global higher contrast or of runtime improvement. The exact theorem is the two-child disjunction; any G theorem needs all atlas classes and exact leaf proofs.

