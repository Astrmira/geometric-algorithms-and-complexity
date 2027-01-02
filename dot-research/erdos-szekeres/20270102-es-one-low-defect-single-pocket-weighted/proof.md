# One defective low-fee bin and one occupied high-fee pocket: exact weighted bound

Use the actual GP and legal integer labels, with S_i=D−F_i, from stretch.md (1). Let L denote all fee-zero/one points. Assume W_L=D+1/2 and at least one high-fee point. Equivalently the N=1 coefficient inequality has exactly one defective bin m with deficit one. This equivalence uses stretch (2) and M(2)=2, as detailed in es-lowfee-defect-gap-localization.

## Theorem

If all high-fee points are in a single actual x-gap between consecutive low points, or one exterior gap, then their total weight is ≤1/2. In particular the original weighted inequality holds for this unrestricted-cost family.

## Imported proven bounds, exact label applicability

The earlier pinned theorem the pinned budget-one projective Kraft theorem proves T≤1 whenever the actual interior budget
G_ab=max_J [sum_{consecutive a,J,b}(H_xy−1)−1−sum_{p∈J}t_p]
is ≤1 (nonempty guarantees G≥1). If E_b−S_a≤2, this follows from summing the original legal pair inequalities along each written sequence: sum(H−1)≤E_b−S_a+sum internal t, giving G_ab≤E_b−S_a−1≤1. The two anchors need not have cost zero: their costs are not part of the pinned definition; the label inequality uses only S_a and E_b. The pinned stock comprises all actual points lying between anchors, with no omitted actual rank witnesses.

The one-sided budget-one theorem in dot-research/erdos-szekeres/2027-01-02-small-pinned-gap-equality-saturation/proof.md gives total weight ≤1 for the stock strictly before right anchor b if E_b≤1. Summing legal inequalities and E_first≥u_first gives G_start≤E_b≤1. Likewise the stock after left anchor a has budget≤F_a, and bound≤1 when F_a≤1. The argument is valid with arbitrary anchor fee; only the anchor E or F matters. Outer ranks are measured strictly within that one-sided physical region. D=0 is already covered by the ordinary prefix Kraft theorem in main path_dual.md, so assume D≥1.

## Proof

Let i,j be neighboring low points whose gap contains every high point. Denote their E labels e,f. The defect-localization theorem gives f>e, and either f=e+1 with m∈{e,f}, or f=e+2 and m=e+1.

* Adjacent gap, m=e. Since H_ij≥3, i has fee1 and S_i=e−1; n0(e)=0 since i is last at its level. If f≤D, bin f is saturated and n1(f)+n0(f)=2. Thus there is a second low point j1 immediately after j, with E_j1=f. Use enlarged pin i,j1, whose margin f−(e−1)=2. The pinned stock contains all highs and j, with t_j≤1 and weight ≥1/2. Its mass≤1, giving high mass≤1/2. If f=D+1, then e=D and F_i=1; the one-sided final stock after i contains j and the highs, so the same bound follows.
* Adjacent gap, m=f. Again t_i=1,S_i=e−1. If e≥1, saturated bin e and n0(e)=0 imply either another fee-one point k at e or the fee-zero point k at e−1, giving S_k=e−1. It precedes i; enlarged pin k,j has margin 2 and contains i and all highs. Apply pinned bound. If e=0, E_j=1 and one-sided initial stock before j contains i and highs. Apply boundary bound.
* Strictly spanning gap f=e+2,m=e+1. The empty intermediate level has z_m=n0(e)=1 since its sole deficit is one against w_m=2. Hence i is the unique fee-zero point at level e, so S_i=e. If f≤D, saturated bin f with n0(f−1)=0 gives two low points at f, hence j,j1 as before. Enlarged pin i,j1 has margin 2 and contains j plus the highs. If f=D+1, then e=D−1 and F_i=1, so use final one-sided bound containing j and highs.

If the single occupied high gap is exterior before the first low point, defect localization forces m=0. Then z_0=0, no low E=0. Saturation at 1 (interior for D≥1) gives exactly two low points at E=1, so the second is a right anchor with E=1, and its initial stock contains the first low plus every high. If the sole occupied gap is after the last low, m=D+1 and z_(D+1)=0 means n1(D+1)=n0(D)=0. Saturation at D gives n1(D)+n0(D−1)=2. These are exactly two low points with S=D−1 (equivalently F=1); all other low points have S≤D−2. The earlier of these is a left anchor of F=1 whose terminal stock contains the later low and all highs. Both exterior cases follow from the one-sided bound. This completes the proof.

## Scope and remaining genuine geometry

No restriction on positive high costs beyond t≥2, no restriction on size, D or convex hull. More generally the enlarged pinned gap bound applies to all points irrespective of whether there are other high points outside it, but the conclusion on total high mass specifically uses a single occupied gap.

For one low defect, two occupied gaps are still possible only for 1≤m≤D. Indeed if m=0 then z0=0 implies no E=0, forbidding an occupied (0,1) gap. If m=D+1 then z_(D+1)=0 implies no E=D+1, forbidding an occupied (D,D+1) gap. At these extreme bins the exterior gap is therefore the only option.

For a double gap with 2≤m≤D−1, the neighboring levels are (m−1,m),(m,m+1), and the sole level-m low point has fee1. Saturated neighboring levels supply two left low labels with equal S=m−2 and two right low labels with equal E=m+1. Enlarging the pin to the outer pair gives margin 3, G≤2, and includes three low points of fee1 in addition to both high pockets. If this G2 stock is mixed-side, the earlier exact mixed-side G2 bound applies; if H_ab=3, nested product Kraft and singleton t≥H_ap+H_pb−5 give mass≤2. General same-side H_ab=4 G2 geometry is not established. If m=1 or D then one of the exterior enlarged anchors may not exist, and the corresponding one-sided G2 remains. D=1 with m=1 separately invokes any available independently proved D1 bound. These are not claimed solved here.
