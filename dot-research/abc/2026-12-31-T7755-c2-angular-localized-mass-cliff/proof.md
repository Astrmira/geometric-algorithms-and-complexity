# Angular-localized false-positive crowding: thin caps on actual spheres in full-log short-coordinate hard families

Combine two separately established inverse results:
* the truncated-power fatness/thin-slab inverse and its unweighted actual-sphere circle corollary (T7300, "thin-slab inverse truncated power fatness");
* "box-proxy crowding inverse in ordinary three-dimensional sphere nets."

The conclusion here goes beyond radial outer cliffs: an extremely crowded **local angular sector of actual true hits** is forced, with false-positive mass physically restricted to the same cap. The result still does not close C1, C2 or C3.

## 1. Hypotheses, surviving family, conclusion

Fix any c>0. Let R=N/k→∞, t=ln(2+R) and N≤R^A for some fixed A (the polynomial threshold window and single critical logarithmic threshold have this property). Let P be an ordinary unweighted finite 3D distinct physical stock with rational coordinate bit complexity O(log N), and F any family of actual real balls, containing at least k actual labels each, whose hitting number is at least c R lnR. Uniform coordinate numerators/denominators are enough; we make no bit restriction on the query centers or radii.

Put
    ρ=t^(−1/4),   s=t^(−1/20),   H=exp(sqrt(t)),   η=1/H.
For all sufficiently large R there is a physical deletion net of size o(Rt) with the following property. Every original ball B(c_B,r) still unhit obeys
   k≤|I_B|≤k t^(1/8)  (harmless integer rounding),
and has an actual circle on its own sphere with all but o(|I_B|) true labels lying within O(√ρ r) of it. Assign each of these nonexceptional labels to a closest point of that actual circle (arbitrary ties; at a tangent point the circle is a singleton). There is at least one arc of length ≤s r on this circle carrying h=ceil(c_0 s k) assigned **actual hits**, for a dimension-only c_0>0. For every such arc (for which at least h assigned labels exist), and any x on that same arc, there are more than

    Hh − k t^(1/8)

actual original false-positive labels in the spatial neighborhood

       ||p−x|| ≤32s r,
       |⟨(x−c_B)/r,p−x⟩| ≤16s² r,
       r ≤ ||p−c_B|| ≤ (1+1100s²)r.                             (1)

Thus a single cap has tangential diameter O(s r) and normal/radial thickness O(s² r), and it houses many *both* actual marks and original misses. The close outsider count is asymptotically at least (1−o(1))exp(sqrt(t)) h, since Hs≫t^(1/8). The hard residual itself still has transversal number ≥(c−o(1))R lnR. The theorem does not say that these caps for different rows are disjoint, concentric, or geometrically well separated. Sharing crowded regions across rows remains a serious open possibility.

## 2. Gates and explicit rational angular charts

First delete all rows above k t^(1/8) by a generic VC threshold net of size O(R t^(7/8)) (if threshold exceeds N, there is nothing to delete). For the thin-circle inverse choose ρ=t^(−1/4), small enough for its hypotheses. Its net size O(R ρ^(−3) ln(2/ρ))=O(R t^(3/4) ln t)=o(Rt). The exceptional hit fraction tends to zero. Its surviving circles can depend on the actual query and may degenerate to one point; this is essential and no common sphere is assumed.

We need only finitely many well-conditioned rational charts, not a continuous continuum of orientations. Let M=ceil(8/s). For each n'=a/M with integer a∈[-M,M]^3 and each coordinate j satisfying |n'_j|≥1/3, use the linear chart with coordinates
     φ(p)=(n'·p, p_l, p_m), where {l,m}={1,2,3}\{j}.
The determinant magnitude is |n'_j|≥1/3, so this map is invertible. Any actual unit normal n has a grid point n' by rounding its coordinates, with ||n−n'||≤√3/(2M)≤s/4 and some coordinate of magnitude ≥1/3 for all small s. There are J≤3(2M+1)^3=O(s^-3) charts. Coefficients have O(log M) bits, so image stock coordinates have O(log N+log M) rational bits (only three terms per sum). The box inverse theorem's parameter L is O(log N+log M)=O_A(t). Thus log(JL)=O(log t).

Take h=ceil(c_0 s k). The box-proxy theorem with H=e^(√t) and η=e^(−√t) yields a single physical net for **all** original balls admitting a sparse auxiliary box in **any** of these charts, of size
   O((N/h) ln(2 J H L/η)) = O(R t^(1/20)(sqrt(t)+ln t)) = O(R t^(11/20)).
This is o(Rt). Consequently for every unhit original ball, every actual h-subset of its hit stock, and each of these charts, the (1+η) enlargement of its tight coordinate bounding box contains >Hh physical labels. This conclusion is simultaneous even for different selected normals, degenerate widths, and arbitrary actual radii.

The thinning gates cost o(Rt) together. To see that h is not too large for the claimed angular arc, partition each actual circle of radius at most r into at most ceil(2π/s)+1 arcs of length ≤sr; degenerate one-point circles need just one piece. At least half the k actual hits remain assigned for large R. Since the assumed hardness and τ≤N imply k≥c lnR, sk tends to infinity. A small absolute c_0, e.g. 1/100, then guarantees some piece carries ≥ceil(c_0 sk)=h labels. This argument also avoids vacuous rounding at tiny k.

## 3. All true-coordinate enlarged boxes in the arc stay in the physical cap

Take any such arc and x on it, and let n=(x−c_B)/r, a unit vector on the true sphere. For each of a selected h true hits p choose its assigned sphere point p'. Because both x,p' are on the actual sphere, and their arc length is ≤sr,
    ||p'−x||≤sr,
    ⟨n,p'−x⟩ = −||p'−x||²/(2r).
Also ||p−p'||≤O(√ρ r)=o(s²r), and for large t we may bound it by s²r. For s≤1/4 this gives
    ||p−x||≤(s+s²)r≤(5/4)sr,
    |⟨n,p−x⟩|≤(3/2)s²r.
Choose a rational chart from §2 with ||n'−n||≤s/4. Its first coordinate difference at p has magnitude ≤2s²r, and its other coordinate differences at p have magnitude ≤2sr. The entire tight chart-coordinate hull of the h marks therefore lies inside this rectangular window relative to φ(x). Homothetically enlarging its coordinate-wise tight box by factor 1+η≤2 keeps coordinate magnitude bounds ≤4s²r and ≤4sr respectively. All these statements also hold when a coordinate interval is a singleton.

For any point y in the inverse image of this enlarged box (no stock restriction yet), put v=y−x. Its two standard coordinates have |v_l|,|v_m|≤4sr. Solving the n' coordinate and using |n'_j|≥1/3 and |n'_l|,|n'_m|≤1 gives
    |v_j|≤3(4s²+8s)r≤27sr.
In particular ||v||≤32sr. Then |n·v|≤|n'·v|+||n−n'|| ||v||≤12s²r≤16s²r. As y is near the same actual sphere point,
    | ||y−c_B||²−r² | ≤ 2r |n·v| + ||v||² ≤1100s²r²,
and hence | ||y−c_B||−r | ≤1100s²r. The rational charts are used through these quantitative inequalities, not by asserting exact alignment of an arbitrary sphere normal with a chart axis.

By the box-crowding gate, this actual enlarged coordinate box contains more than Hh physical labels, of which at most |I_B|≤k t^(1/8) belong to the original true ball. Every outsider lies in the cap just proved; its distance is ≥r (strictly >r for closed original balls), so it obeys all of (1). The chosen h labels themselves are also in the cap, and there is one such cap for every eligible arc. This proves the theorem.

### Limitations

If the stock precision is unrestricted, log L might be enormous; the box gate cannot automatically be paid at this rate. More generally the same conclusion holds whenever ln(JL)=O(t^a) with a<19/20, with the same small angular scale and o(Rt) gate; the bit hypothesis is adequate, not necessary. Even under short coordinates, this necessary crowding condition is not an incidence upper bound for all overlapping caps. It does not prove global C2 impossibility, nor that one stock cannot support many thresholds. The previous disjoint-copy near-miss example already shows severe local crowding is compatible with a cheap hitting net.

## Exact replay

Run node check.js. The independent reference uses 32 rational actual 3D query spheres, including nearly tangent and degenerate actual circles, nontrivial rational orthogonal frame rotations and rational rounded normal charts. It checks 288 true sphere directions/actual interior marks, 256 inverse-chart enlarged-box corners (all metric, normal and squared-radius estimates exact), eight zero-width chart coordinate cases, and 3,488 actual query-sphere label comparisons. On 23 of the fixtures all eleven distinct radial exterior clones per true hit remain within the same enlarged marked coordinate box; in total 2,277 actual exterior labels are tested inside the corresponding caps, with maximum crowd ratio 12. The far nonlocal exterior labels are separately present. This validates the exact local geometry, not a numerical realization of a full-log hard family.
