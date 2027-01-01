# Sparse aspect-ratio palettes and sparse one-sided radius accumulation

## Statement and scope

Let ℰ be any subset of (0,∞) with inf ℰ=0. For every pair of integers c≥1, k≥2, axis-parallel ellipses whose defining inequality is a(x-u)^2+b(y-v)^2<K, with a/b ∈ ℰ and a,b,K>0, have a finite strict exact-k trace hypergraph not properly c-colourable. No multiplicative closure, density or rate of accumulation of ℰ is assumed.

More precisely, for each c,k,ℰ there is one finite ordered abstract k-uniform hypergraph, one fixed vector of pairwise distinct vertex abscissae, and positive constants e,M independent of η, such that for every η>0 the same abscissae admit an ellipse realisation with:
* every point and the entire vertical projection of every witnessing ellipse contained in (-η,η);
* every witnessing ellipse's horizontal projection contained in [-M,M];
* the same witnesses preserve every strict incidence when any point abscissa is independently perturbed by at most e, with ordinates fixed.

Consequently, if a positive-radius set ℛ has an accumulation point R_0>0 approached from below by its elements, then ordinary balls in R^3 with radii in ℛ have infinite heavy chromatic number. All finite exact-k lower-bound stocks can lie on the same saddle z=(x^2-y^2)/(2R_0) arbitrarily close to its origin. Several disjoint candidate radii are not necessary at a given inductive step; the construction uses at most c distinct aspect ratios and at most c actual ball radii for fixed c,k. This is an exact-radius theorem, including arbitrarily sparse sequences with this one-sided accumulation. It strengthens the prior geometric progression radius theorem. It does not address a radius set accumulating only from above, only at zero, or only at infinity.

## 1. The strengthened induction

We use the stage-forest hypergraph H_c from Damásdi (arXiv:2602.18235v1, Lemma 2.1), and the disk path lemma from our previously frozen saddle theorem T16875 §2. Recall: if H_{c-1} has m ordered vertices, the root stage has m^k lexicographic vertices. A level j stage consists of m^{k-j} ordered vertices partitioned into consecutive m-blocks. For every selection of one vertex per block create its own child stage, each selected parent receiving one child. Stop at depth k-1. Witnesses are all full k-vertex ancestor paths and a copy of H_{c-1} in every stage block. The forced use of all c colours inside every block then allows one chosen colour to follow a full path, contradicting proper c-colouring. The disk path lemma realises all stages on distinct horizontal lines, with each child abscissa arbitrarily close to its parent's abscissa, and strict full-path disk witnesses. It is applicable once to a fixed list of distinct prescribed root abscissae.

The induction invariant is exactly the three bullets in the statement plus a palette-size bound of at most c. Normalise the fixed abscissae into [0,1] by one common similarity and translation, which preserves ellipse ratios. This is an innocuous normalisation of a fixed abscissa vector: to obtain any prescribed vertical footprint after similarity, ask for the correspondingly smaller footprint before similarity. Horizontal tolerance e and bound M are rescaled by fixed factors. The result may always be given with the actual increasing abscissa order, independent of η.

### Base c=1

Take k fixed distinct abscissae in [0,1], ordinates zero, one horizontal-centred ellipse with x-semiaxis 2 and y-semiaxis 2√ρ. Here ρ ∈ ℰ is small enough that 2√ρ<η. The ratio a/b is exactly ρ. An e>0 fixed, for example 1/4, works for all such choices of ρ, and M=3 suffices. This verifies every quantifier.

### Inductive step: freeze all horizontal geometry first

Suppose the invariant for c-1 yields fixed template abscissae X_1<...<X_m in [0,1], horizontal tolerance e>0 and bound M≥2. Decrease e if necessary so e≤1 and put g=min(X_{i+1}-X_i)>0. Choose λ_1=1 and λ_{l+1}=qλ_l for a single sufficiently small 0<q<1. Require
    q/(1-q)<min(g/4,e/8),  and  (g/2)/q > 2M+6.
Give each root (i_1,...,i_k) the prescribed abscissa sum_l λ_l X_{i_l}. The first differing digit dominates the remaining tail, so this is indeed a strict lexicographic order. Apply the disk path lemma with every parent-to-child horizontal shift less than eλ_k/(8k). Its output, including all disk witnesses, is fixed once and for all before specifying η. Each vertex differs from its own root abscissa by <eλ_k/8. Make a single sufficiently small generic horizontal perturbation of all resulting points, bounded by eλ_k/8, to ensure all their abscissae are mutually distinct; keep ordinates on their original stage lines. By the finite strict path margins this is possible without changing any path trace. Henceforth the resulting stock (x_v,y_{S(v)}) and all path disks are fixed. Call y_S the distinct real stage heights.

For a level j stage put L=k-j. Its inherited order consists of all prefixes of length L in [m]^L, the remaining root digits depending on the particular stage. In each consecutive block the first L-1 digits are fixed and the last digit i ranges over [m]. With b=sum_{l<L}λ_l X_{i_l}, we have the uniform horizontal error bound
    |x_v-(b+λ_L X_i)| < λ_L e/2.
Indeed the root tail is <λ_L e/8 and the total path and generic perturbations <λ_k e/4. The bound is strict and has a positive unused margin relative to e. Distinct block bases, if L≥2, differ by at least (g/2)λ_{L-1}, hence by more than (2M+6)λ_L. For L=1 there is just one block. In particular a block witness with horizontal projection [b-Mλ_L,b+Mλ_L] excludes every other block of that stage by horizontal separation alone, even under any additional abscissa perturbations of absolute size at most λ_k e/4. To see this directly, the other block's point lies within λ_L(1+e/2)+λ_k e/4 of its base, which is at distance >(2M+6)λ_L from b. The margin is uniform.

Since full-path disk signs are now all strict on this fixed finite geometry, choose a fixed τ>0 such that every simultaneous point perturbation with both |x shift|≤τ and |y shift|≤τ preserves every path witness. This follows from continuity of finitely many quadratic powers on a compact small box; τ depends on the frozen geometric output, not on η or any ratio. Take it smaller if necessary. Also let d>0 be the minimum gap between distinct stage heights (if there is only one stage set d=1). Choose a fixed new horizontal tolerance
    e_new=min(τ/2, λ_k e/4, one quarter of the smallest gap between all frozen abscissae).
Every term is strictly positive and independent of η.

### Inductive step: choose vertical footprint and palette only now

Fix any η>0. Let B be a finite bound for the absolute ordinates of all frozen stage points and all endpoints of the vertical projections of the fixed path disks, with B≥1. Choose ONE ratio ρ_path ∈ ℰ so small that s=√ρ_path satisfies sB<η/3. Apply the global linear map (x,y)↦(x,sy) to the frozen path geometry and all path disks. Their transformed witnesses are axis-parallel ellipses of ratio exactly ρ_path. Their x-projections did not change. Crucially, an abscissa shift of at most τ and an ordinate shift of at most sτ in the scaled chart pull back to the same fixed rectangle of tolerated shifts in the disk chart, so preserve all strict path signs. No η-dependent loss in horizontal tolerance occurs.

Choose a common positive target template footprint ξ so small that
    ξ < min(η/3, sd/4, sτ/2).
Use the inductive hypothesis ONCE with this ξ, obtaining the same fixed template abscissae X_i, ordinates Y_i, and all template witness vertical projections in (-ξ,ξ), using at most c-1 ratios in ℰ. For every block with base b, stage height y_S, and scale λ_L, use the uniform similarity and translation
    (X,Y)↦(b+λ_L X, sy_S+λ_L Y)
on this one chosen template family. Put the corresponding block vertex's ordinate equal to sy_S+λ_L Y_i, keeping its already frozen abscissa x_v (the abscissa discrepancy is <λ_L e/2). This is a uniform similarity, NOT the earlier anisotropic scaling: ratios are exactly unchanged and the same chosen template ratio palette is shared by every block. The inductive hypothesis gives the strict trace on that block even after an additional independent abscissa shift ≤ e_new, since the normalised total error is <e/2+e/4<e.

All block witnesses exclude same-stage other blocks by the fixed horizontal gap proved above. Every point and witness from stage S is in the horizontal strip |y-sy_S|<ξ, since λ_L≤1. These strips for different stages are disjoint because 2ξ<sd; thus they exclude every other stage even under arbitrary horizontal shifts. Also all ordinates moved by <ξ<sτ/2 from the scaled frozen path stock. So the path witnesses, unchanged after this vertical template insertion, remain correct even under every further independent horizontal perturbation ≤ e_new: this is precisely the pullback rectangle estimate.

All the point ordinates and every witness vertical projection lie in (-η,η) by sB<η/3 and ξ<η/3. The horizontal projections are uniformly bounded independently of η: path witnesses have their original fixed x-projections, block witnesses lie in [b-Mλ_L,b+Mλ_L], and the finitely many b,λ_L were fixed prior to choosing η. This constructs a fixed M_new. There are at most 1+(c-1)=c distinct ratios, since only one template family was used and the paths have a common ratio. The fixed x vector with its increasing order, e_new and M_new meet the strengthened invariant. This completes the induction, using neither ratio multiplication nor a density assumption.

## 2. Transfer to exact radii from an arbitrary below-accumulation set

Fix R_0>0 and a set ℛ ⊂ (0,∞) with R_0 as a limit of ℛ∩(0,R_0). Put
    ℰ={ (R_0-r)/(R_0+r) : r∈ℛ, 0<r<R_0 }.
Then inf ℰ=0. By Section 1 choose a finite exact-k obstruction with permitted ratios. For each witnessing ellipse, multiply its inequality by a positive factor to write
    F(x,y)=A(x-u)^2+B(y-v)^2-K<0, A+B=2, A/B=ρ∈ℰ.
Let C_0=Au^2+Bv^2-K and t_0=R_0(B-A)/2. Then t_0=R_0(1-ρ)/(1+ρ) is exactly the allowed radius r corresponding to ρ; it is positive. For a common small δ>0 map all points to
    P_δ(x,y)=(δ x,δ y,δ^2(x^2-y^2)/(2R_0)).
For this ellipse put D=A^2u^2+B^2v^2-C_0 and
    t_δ=√(r^2-δ^2 D),     C_δ=(δ Au,δ Bv,t_δ).
The radius of its actual ball is EXACTLY r, rather than the perturbed radius in the variable-radius saddle transfer. Since r>0 each t_δ is real and positive for small δ; t_δ-r=O(δ^2). Direct expansion yields
    ||P_δ-C_δ||^2-r^2
      = δ^2 F(x,y)
        +δ^2 (t_0-t_δ)(x^2-y^2)/R_0
        +δ^4(x^2-y^2)^2/(4R_0^2).
The error is O(δ^4), uniformly over the finite stock and witnesses. All original F-signs are strict. Thus one positive sufficiently small δ preserves every incidence, with the true radii in ℛ and the same at-most-c palette size. Decreasing δ makes the stock arbitrarily local on the fixed saddle. This proves the asserted ordinary-ball colouring consequence for every c,k.

A further consequence: for any C^2 nonumbilic surface at a point, choose normal orientation and principal directions with principal curvatures κ_1>κ_2 and κ_1>0. If ℛ accumulates from below at R_0=1/κ_1, the admissible ratio set {(1-rκ_1)/(1-rκ_2):r∈ℛ, 0<r<R_0} has infimum zero and positive denominators. Normalise each ellipse to coefficients A=1-rκ_1, B=1-rκ_2, choose t_δ as above, and use the quadratic Taylor jet of the actual graph. The signed power is δ^2F+o(δ^2) uniformly over the finite sample, preserving all strict signs. Thus the exact-radius lower bound holds on every such surface locally, not merely the explicit saddle. This latter statement requires the accumulation point to match a positive principal focal distance; it is not a statement about arbitrary prescribed radii on a fixed surface.

## Scope and provenance

The only imported geometric construction is the audited disk path lemma of T16875; the combinatorial forest is explicitly attributed to Damásdi, arXiv:2602.18235v1 §2. The new step is the allocation of horizontal tolerance and arbitrarily flat vertical footprint as separate inductive resources, eliminating the multiplicative palette constraint. This extends the 2025 survey Problem 6.5/9.7 negative result, not a separate count of solved external questions. Unit balls in R^3 remain open. The stronger conjecture that *every* infinite positive-radius set has infinite heavy chromatic number remains unproved, including sets accumulating only from above / zero / infinity. No claim of priority or external peer review.
