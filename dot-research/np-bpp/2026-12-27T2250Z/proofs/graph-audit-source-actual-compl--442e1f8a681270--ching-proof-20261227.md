# Boolean leaf observations in actual complete exact-one trees

## Setting

Consider a complete rooted actual proper exact-one incidence tree of material depth d. Each nonleaf material has two child rows, each child row has two fresh child materials as its other entries, and there are no further rows. Every nonroot nonleaf material has degree three; the root degree is two (a degree-three center variant with three child rows is mentioned below). All leaves are at the same depth, and are degree-one boundary materials. A complete true physical exact assignment is fixed for certificate complexity. Only selected true boundary leaf bits may be revealed. A root bit is forced precisely when every actual Boolean exact extension of the observed bits has that root value. No exterior constraints, other observations, or linear-only inference restrictions are imposed.

## 1. Exact minimum Boolean certificate size

For any rooted subtree, given observed true leaves within it, its feasible root states form a nonempty subset of {0,1}. A child row with true parent 0 has precisely one true-one child and one true-zero child. The row excludes parent value 1 iff its true-one child is forced to one: otherwise that child can be zero and its sibling can also be zero, so parent 1 remains feasible. A row with true parent 1 has both children true zero. It excludes parent value 0 iff both child bits are forced to zero: if either can be one, the other can still be zero and parent 0 is feasible. This uses actual disjoint descendant subtrees, so all indicated child assignments are simultaneously realizable.

The parent has two independent row subtrees conditional on its bit. Thus its opposite value is excluded iff at least one child row excludes that value. There is no additional Boolean inference from combining two row subtrees that each permit the opposite value.

Let A_d (respectively B_d) denote the minimum number of observed true leaves forcing a true root-zero (respectively true root-one) in depth d, for any exact physical assignment. At depth zero one must reveal the root itself, so A_0=B_0=1. The preceding exact characterization gives

    A_d=B_(d−1),  B_d=2 A_(d−1).

These recurrences are both sufficient and necessary: take a minimizing row and child certificates for sufficiency; necessity follows that some row must exclude the opposite, requiring exactly the indicated child force conditions in disjoint subtrees. Induction gives

    A_d=2^floor(d/2),  B_d=2^ceil(d/2).

In particular minimum certificate size grows on the order of the fourth root of the number 4^d of boundary leaves. This result concerns actual Boolean extension, not just linear row combinations, and holds for every true exact assignment of the complete region. A degree-three root with three child rows has the same minimal certificate sizes for d>=1; choosing one of the three rows does not change the necessary number of child certificates.

## 2. Exact canonical erasure recursion

Generate the canonical exact physical law: root one with probability 1/3, and for each child row independently conditional on its parent, choose both children zero if the parent is one, and choose the two possibilities (1,0),(0,1) uniformly if the parent is zero. Reveal every actual leaf bit independently with probability q; unrevealed leaf values remain unknown. This defines a joint distribution of a correct assignment and a leaf subset. Define a_d=Pr[forced zero | root true zero] and b_d=Pr[forced one | root true one]. Then a_0=b_0=q. Using the exact Boolean row conditions above gives

    a_(d+1)=1−(1−b_d)^2,
    b_(d+1)=1−(1−a_d^2)^2.

Indeed for a zero parent row the selected child is true one and is forced with conditional probability b_d regardless of which child's role was selected. For a one parent both children are true zero and their descendant random choices and leaf observation subsets are independent conditional on those child states, so both are forced with probability a_d^2. The two child rows are independent conditional on the parent bit. No independence of siblings' unconditioned true bits is asserted.

For a degree-three center with depth d>=1, use a_{d−1},b_{d−1} for the child branches and replace the exponent two on the outer parent combination by three.

## 3. Two-generation thresholds

Put F(x)=1−(1−x²)^4. The two-step zero-force recursion is a_(d+2)=F(a_d). Besides 0 and 1, F has exactly one fixed point r in (0,1), equivalently

    (1−r)^3(1+r)^4=1.

To see uniqueness, on (0,1) the logarithmic derivative of the left side is (1−7x)/(1−x²), positive before 1/7 and negative thereafter; the value is 1 at zero and tends to zero at one. Moreover F(x)-x is negative on (0,r) and positive on (r,1), as follows by factoring 1−x before comparing with (1−x²)^4. Monotone iterations therefore converge to zero below r and one above r. Let s=1−sqrt(1−r)=2r²−r⁴; then s<r and G(s)=s for the two-step one-force map G(b)=1−(1−(2b−b²)^2)^2, which is conjugate to F by the strictly increasing map f(b)=2b−b² (since F=f∘g, G=g∘f, g(a)=2a²−a⁴).

Starting a_0=b_0=q, the even-depth limits are:
- if q<s, both even-depth probabilities tend to zero;
- if s<q<r, a_even tends to zero and b_even tends to one;
- if q>r, both tend to one.

Odd-depth limits follow by applying f,g to swap the roles in the middle regime; at q=s or q=r the corresponding fixed-point subsequence remains exactly at the relevant interior fixed point, with the other subsequence's limit given by the same formulas. Numerically r≈0.2818376366 and s≈0.1525553921 (not required by the proof). Thus the exact logical reconstruction exhibits a two-parity intermediate regime; a single scalar threshold would misdescribe it. With full observation q=1 the root is always forced.

The one-path bit transition in the canonical law is P=[[1/2,1/2],[1,0]], eigenvalues 1 and −1/2. Material branching is four, so the classical squared-correlation product is exactly 4(1/2)^2=1. Nevertheless the full boundary deterministically reconstructs the root due to the exact Boolean row relation; no general reconstruction theorem or independence-based inference is necessary.

## 4. Scope

This is an exact observation certificate and erasure law on a complete actual tree. A cubic high-girth incidence ball of suitable radius has this tree form with a three-row center, provided the entire outer boundary is treated as the only observation interface and all exterior constraints are omitted. It does not bound arbitrary nonlinear inference after earlier external constraints, arbitrary observations inside the region, or globally prederived aliases. The random observations are correct bits of an actual true assignment; the theorem neither computes those bits without a target nor supplies a general solver. It is a nonlinear local-support boundary distinct from the earlier original-linear Moore witness estimate.
