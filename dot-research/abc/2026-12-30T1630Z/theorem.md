# Exact one-sided retained-arc supremum for a zero-margin Minkowski chain along the inner affine law

Fix 1<λ<3, p=(λ+1)/2∈(1,2), q=p−1, and λ-axis family E_s=diag(e^{(λ+1)s},e^{(λ−1)s}) U (constant common c is immaterial). For χ∈(0,1], let A_χ(E_s) be the actual upper-right quadrant ellipse arc from its top (x=0) through normalized horizontal coordinate x/a_s=χ, including both endpoints. Seek one Minkowski-comparable family of arbitrary compact convex subbodies V_s⊂E_s containing A_χ(E_s) for every s∈R, even allowing non-symmetric bodies and comparison up to translation. Then the exact maximum is
                  χ_arc² = (p²−1)/(2p−1)
                          = (λ−1)(λ+3)/(4λ).               (1)
This is strictly larger than the symmetric slab one-chain optimum χ_slab²=(λ−1)/2. It is a *one-sided* actual boundary arc: it does not assert the same one-chain coverage of both reflected sides or a larger symmetric slab.

We also obtain a linear strong-net reduction for the original affine family on its larger closed central slab: a union of four one-sided-arc chains, the earlier central-slab chain, and a positive-relative-margin inner net covers this slab exactly with a bounded number of subranges. Any original heavy query whose trace has a fixed fraction within |x|≤χ_arc a_s can therefore be serviced by Oλ(R) points (with fraction-dependent constant), under either boundary convention as explained below. The remaining unclosed part is the two narrower extreme tip caps.

## 1. Set up the generator

Write D(t)=sqrt(1+t²), normalize positive upper-right normals as (1,t), and let τ≥0 denote the lowest normalized slope of the retained arc, χ²=1/(1+τ²). The actual support derivative along s, evaluated at normalized t, is
      G(t)=2[qD(t)+1/D(t)].
The velocity of its support point at fixed world normal, expressed in the normalized physical axes at that s, is
      v(t)=(G(t)−tG'(t), G'(t))
           =(2p/D(t)+2t²/D(t)^3, 2q t/D(t)−2t/D(t)^3).
On t≥0, G'' has sign of (p−2)+(p+1)t². Let t_g²=(2−p)/(p+1). If τ<t_g, choose a normalized contact t in (τ,t_g) and another t>t_g. For two sufficiently nearby scales s<t' the actual support functions of both putative subbodies coincide with their original ellipse support on neighborhoods of both corresponding fixed world normals. The directional tangential Hessian of the forward support difference is negative in the first neighborhood (G''<0), and positive in the other. Hence neither the forward nor reverse support difference is convex; no such chain is possible. Positivity/negativity is strict by continuity as the scales approach each other. Thus τ≥t_g is necessary.

For τ≥t_g define Z the compact convex hull of the velocity arc v(r), r∈[τ,∞], including its limiting endpoint v∞=(0,2q). Since v'(r)=G''(r)(−r,1), with G''≥0 on that interval, for n=(1,t), its support is G(t) if t≥τ, and the linear tangent v(τ)·(1,t) if t≤τ. For a normal with negative first coordinate the maximum over this curve instead occurs at one of its two endpoints: the derivative sign changes from negative to positive or stays constant, never from positive to negative. With zero first coordinate the appropriate y extreme is also an endpoint.

Define a compact convex candidate K_s by its support function
        h_{K_s}(n)= ∫_{−∞}^s h_{diag(a_u,b_u) Z}(n) du.
Both axes a_u,b_u tend to zero as u→−∞, so this integral converges absolutely; a finite integral of convex positively homogeneous functions is a compact convex support. Its dependence on s is equivariant: K_s=diag(a_s,b_s) K_0. It is a Minkowski chain by construction. On every normalized retained normal t≥τ at time s, its normalized slope at every earlier u≤s is e^{2(s−u)}t≥τ. On that normal the generator equals the original ellipse support derivative for the whole integration interval. Consequently h_{K_s}=h_{E_s} on all retained normals: if K_s⊂E_s, the unique ellipse supporting point is in K_s. Thus it remains to determine exactly when K_0⊂U.

## 2. K_s is forced inside any feasible chain

For any hypothetical V_s⊂E_s retaining the arc, the comparison order is increasing in s. Indeed for any scales s<t choose a fixed positive normal sufficiently near the upward vertical so that every intermediate scale has normalized slope strictly beyond max(τ,t_g); their ellipse support derivative has positive tangential Hessian there, so the support difference h_{V_t}−h_{V_s}=h_{E_t}−h_{E_s} on that local normal neighborhood has positive curvature. The reverse support difference would have negative curvature, impossible for a summand support. Translations only add linear functions and do not affect this obstruction.

For a short subinterval [u,u+ε], choose any fixed finite normalized r>τ at time u and corresponding world normal. When ε is sufficiently small that the normalized slope at u+ε remains>τ, both V supports equal the ellipse supports on a neighborhood of this world normal. Therefore the summand support h_{V_{u+ε}}−h_{V_u} is differentiable there, and its gradient equals the difference of the two original ellipse support points. This vector is in the actual translated summand body, so its scalar product with any test normal n lower bounds that summand support evaluated at n. Divide by ε: uniformly for u on compact intervals and any fixed finite collection of r>τ, these gradients converge to diag(a_u,b_u)v(r) by direct differentiation. Maximize the lower bound over that finite collection on each subinterval, sum over partitions of [S,s], then take mesh size→0. Riemann integration proves
 h_{V_s}(n)−h_{V_S}(n)≥ ∫_S^s max_r n·diag(a_u,b_u)v(r) du.
Choose increasing finite dense subsets of (τ,∞) approaching both endpoints. The velocity arc is compact after adding its infinite endpoint, so the finite maxima converge to the support of Z and bounded convergence on [S,s] applies. Finally S→−∞ and |h_{V_S}(n)|≤max(a_S,b_S)||n||→0 (because V_S⊂E_S) yields h_{V_s}(n)≥h_{K_s}(n). Thus K_s⊂V_s is forced for every s. No self-similarity of hypothetical V, nor differentiability in s, was assumed. Therefore the minimum-generator construction fits the ellipses if and only if any feasible chain exists.

## 3. Compute K_0 exactly

Write z=τ², Dc=D(τ), w0=t0²=(2−p)/q from the slab theorem. Put
       u=1/Dc+z/(p Dc³),
       v=τ/Dc−τ/(q Dc³),
       w=τ^{2−p}/(pq Dc³).
The start velocity is v(τ)=(2p u,2q v). For normals (1,t), 0≤t<τ, split the generator integral at s_c=(1/2)ln(t/τ) (when t=0 use the endpoint limit). Before this time its normalized argument exceeds τ and the support is G; afterward its support is the linear tangent. Integrating yields
       h_{K_0}(1,t)= F(t)=u+v t+w t^p,  0≤t<τ.
The constants give value, first and second derivative agreement with D at τ, including w p q τ^{p−2}=Dc^{-3}. For t≥τ, F=D. For t<0 with first normal coordinate positive the generator is always its start endpoint, and the support point is P0=(u,v).

For normal in the upper-left quadrant (first coordinate≤0, second≥0), generator support selects v∞ (v∞ has smallest x, largest y), so its integrated support point is P∞=(0,1). For both coordinates strictly negative, the generator selects between its two endpoints. Put T=|n_y/n_x|, Tlim=v(τ)_x/[v∞_y−v(τ)_y]>0. At scale s the start endpoint wins precisely when e^{−2s}T≥Tlim. This wins at all past scales if T≥Tlim and yields P0. Otherwise switch at s_c=(1/2)ln(T/Tlim)<0, yielding support point
        Pmix=(u r^p, 1−(1−v)r^q),      r=T/Tlim∈(0,1).
For z0=r^q∈[0,1], its horizontal coordinate is u z0^{p/q}≤u z0, while the vertical coordinate equals that on the segment P∞ to P0 at weight z0. Its x is nonnegative, and its y is that same segment ordinate. So if P0 lies in the unit disk, Pmix does too. At normal axes take continuous limits. The above support points can also be justified directly by integrating the (unique except possibly one switch time) generator supporting points, which yields a maximizer of the integral support.

For normals (1,t) with 0<t<τ, supporting point is
     P(t)=(u−q w t^p, v+p w t^q).
At t=τ it equals the disk contact; at t=0 it is P0. Its squared Euclidean norm derivative has the sign of
     k(t)= y(t)−t x(t)=v+p w t^q−u t+q w t^{p+1},
because P'(t)=F''(t)(−t,1) with F''>0. Now k(τ)=k'(τ)=0 by value/slope/curvature matching, and
     k''(t)=pq w t^{q−2}[(p−2)+(p+1)t²].
For τ>t_g, k' decreases from +∞ to its negative minimum at t_g, then increases to zero at τ. Consequently k increases to a unique maximum and then decreases to zero; it is positive near τ. If k(0)=v≥0 then k≥0 throughout; otherwise it has precisely one negative-to-positive sign change. Thus the squared norm of P(t) is either increasing or first decreasing then increasing; its maximum is at an endpoint. If τ=t_g, k' stays positive until its zero endpoint and k(t)<0 before the endpoint; the maximum norm is again at P0. Therefore this entire upper-right support transition lies in the disk if P0 does. All remaining positive normals t≥τ have unit circle supporting points exactly.

Together these cases prove K_0⊂unit disk **if and only if P0∈unit disk**, for τ≥t_g. Necessity also follows because P0 is its actual support point at (1,0). Sufficiency follows since each direction of K_0 has a described point of norm≤1, hence its support is≤the unit disk's.

Finally elementary algebra gives
 ||P0||²−1 =
 z [ C1 + C2 z ]/(1+z)^3,
 C1=(2−p)/p+(2−p)²/q² >0,
 C2=−(p+1)/(p² q)<0.
The zero away from z=0 is
                  z*= (p/(p+1)) (2−p)/q.
This is strictly greater than t_g² and strictly below w0. The disk criterion is z≥z*. Thus the smallest feasible retained normal cutoff has τ²=z*, and largest χ²=1/(1+z*)=(p²−1)/(2p−1), proving (1) constructively and against arbitrary competing chains.

## 4. Wider central-slab zero-margin linear reduction without asserting one chain

Let χ=χ_arc from (1), and let χ0=χ_slab from the earlier symmetric slab theorem. For each of the four quadrant orientations use the appropriate reflected version of K_s at cutoff τ²=z*. These are four exact Minkowski chains of subbodies; additionally the symmetric slab chain covers all points at |x|≤χ0 a_s. The interval [χ0,χ] is nonempty and lies strictly inside (0,u), because p0's horizontal coordinate u is strictly larger than the retained arc endpoint χ (u=χ+z/(pDc³)>χ). The one-sided body K_0 contains the full upper circle arc for horizontal x∈[0,χ] and also contains P∞ and P0. Hence for each x∈[χ0,χ] its vertical section contains the upper circle height and the point on the segment P∞–P0 at that horizontal coordinate. These two heights have a strictly positive continuous difference throughout [χ0,χ]: P∞ and P0 are distinct unit disk boundary points at the optimal threshold, all chord points strictly between them are strictly interior to the disk, and x stays away from the chord endpoints 0,u. Thus there is a uniform positive vertical strip thickness between the actual upper circle and the lower chord inside K_0, including at χ. Reflected versions cover the corresponding lower and left boundary strips.

All unit disk points in |x|≤χ missed by these five subbodies are consequently in a compact strictly interior region, in the following quantitative sense: on |x|≤χ0 the earlier slab covers everything; beyond it a missed point lies at a uniform positive vertical distance from both true upper and lower circle boundary, so its Euclidean radial distance is ≤1−δ' for some δ'=δ'(λ)>0. The same bound holds for missed points if the subbodies are taken open and the original point is interior: interior points arbitrarily close to the outer true arc are in the interiors of the appropriate K_0 because the vertical section thickness is positive and the supporting arc continues in x across each vertical endpoint of [χ0,χ]. At x=χ itself, K_0 contains P0 with x=u>χ, ensuring a genuine two-sided x-neighborhood below the top arc (convex combination), just as in the previous slab endpoint argument. If necessary, choose a smaller δ' so that any residual point not covered by interiors lies strictly inside the (1−δ') disk.

After affine mapping this gives a cover of the original central slab by five Minkowski-chain subbodies and the δ'-homothet interior. The δ'-robust primal result for λ>1 is linear for all scales because both axes of E_s are monotone (earlier C4 robust affine phase/coarse-width theorem). For any original query with ≥k=ηN/R points in this wider slab, at least k/6 of them are in one of the five subbodies or its robust inner homothet (by the cover, for either open or closed convention). Apply separately the five ordinary linear chain nets at threshold k/6 and one robust linear net at the same threshold; union the selections. Every hit lands in the original, so this costs Oλ(R/η). No artificial margin is imposed on the original counts. This strictly strengthens the known exact core reduction while leaving extreme tip-dominated queries open.

## 5. Exact replay

The companion Fraction checker verifies the radical-free algebraic criterion ||P0||²≤1 precisely at and around z*, the matching support/derivative formulas, the k'' sign and endpoint norm mechanism on rational-parameter grids, and actual support gradient contradictions in the excluded ranges. The analytic proof supplies arbitrary λ, arbitrary competing subbodies and complete shape path validity.
