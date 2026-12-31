# C6: r-free fractional independence of one-step tangent cross facets

## 1. Statement

Let a fixed full-dimensional simplicial inscribed macro 4-polytope have distinct unit sphere vertices \(p_1,\dots,p_m\). Replace \(p_i\) by finitely many fine labels having true sphere paths
\[
          x_{ia}(\epsilon)=p_i+\epsilon u_{ia}+o(\epsilon),
                  \qquad u_{ia}\in p_i^\perp ,
\]
with distinct velocities within each macro. The velocity stock may have affine dimension zero, one, two or three. Assume only that no label lies in the relative interior of a one-dimensional face of its velocity hull (this includes the whole segment when that hull has dimension one). Arbitrarily many labels on two-dimensional faces, including labelled nonvertices in their relative interiors, are permitted. Full-dimensional velocity interiors are unrestricted. In dimension two the entire polygon may contain arbitrarily many labels.

As usual let \(H\) be a graph of old macro edges hitting every old tetrahedral facet, with maximum degree \(\Delta\). For every sufficiently small scale the hypergraph of all actual fine facets touching at least two distinct macros has a fractional coloring with total weight bounded by an absolute constant depending only on \(\Delta\). Equivalently, there is \(c_\Delta>0\) such that for **any nonnegative weighting** of the fine labels, some cross-facet-independent subset has at least the fraction \(c_\Delta\) of the total weight. It also has an ordinary weak coloring using \(O_\Delta(\log(m+1))\) colors, independently of the number of labels per macro.

In particular this removes the bounded two-dimensional contact cap and uniqueness of old-facet-normal maxima from the one-step independence statement in the bounded-contact normal-edge cluster graph packet. It does not give a bounded-degeneracy pair graph here: that stronger conclusion used the contact cap. This is a single substitution statement, not a bound for fine facets wholly inside one macro stock or a general unbounded-depth hierarchy. Velocity-edge-interior labels are a genuine omitted case (a long collinear first-order bank can give arbitrarily large tied edge sets).

## 2. A two-dimensional velocity face has just one relevant old support direction

Write a possible limiting outward old support normal exposing \(p_i\) as \(n=\alpha p_i+\beta v\), where \(v\in p_i^\perp\setminus\{0\}\) is a fixed tangent direction and \(\beta>0\). The old support inequalities are
\[
 n\cdot(p_i-p_j)=
       \alpha(1-p_i\cdot p_j)-\beta v\cdot p_j\ge0
                     \quad(j\ne i).
\]
If the normal also exposes some other macro, one of these inequalities is an equality. Since \(1-p_i\cdot p_j>0\), this determines the ratio
\[
          \frac{\alpha}{\beta}
              =\lambda_i(v):=\max_{j\ne i}
                    \frac{v\cdot p_j}{1-p_i\cdot p_j}.         \tag{1}
\]
Thus for a *fixed oriented tangent direction* \(v\), there is a unique outward ray capable of exposing \(p_i\) and any other macro. Its other exposed macro vertices form the finite set
\[
             N_i(v)=\left\{j\ne i:
               \frac{v\cdot p_j}{1-p_i\cdot p_j}
                           =\lambda_i(v)\right\}.             \tag{2}
\]
The old polytope is simplicial and this is one proper exposed face containing \(i\); hence \(|N_i(v)|\le3\). The ratio formula includes negative values of \(\lambda_i(v)\) and does not presuppose that the outward ray lies on an old facet normal rather than the interior of an old edge or triangle normal cone.

When a full-dimensional tangent velocity hull has a proper two-dimensional facet \(F\), any normal maximizing exactly that facet projects onto the unique positive normal ray \(v_F\) of \(F\). Consequently a cross-macro facet using repeated labels from this exposed facet can meet only macros in \(N_i(v_F)\) in addition to \(i\). For a two-dimensional velocity polygon, a constant projected objective on the whole velocity plane has tangent direction among precisely its two opposite perpendicular rays, with the same formula (1) for each. This observation is independent of how many labels tie in that plane, including its internal labels.

## 3. Face responsibility with a bounded number of charges per label

Consider one full-dimensional three-dimensional velocity hull. Let \(\mathcal F\) be the sets of all stock labels on its genuine proper facets, and let \(d_a\) be the number of these facets containing label \(a\). We can choose at most one **exempt** label per facet so that every label is nonexempt, or *responsible*, in at most \(24\) incident facets.

The key hereditary incidence inequality is
\[
       \sum_{F\in\mathcal F} (|F\cap U|-1)_+
                          \le 24|U|                            \tag{3}
\]
for every subset \(U\) of the velocity labels. To prove it, discard old facets meeting \(U\) in fewer than two labels. The old supporting plane of any remaining \(F\) exposes \(\operatorname{conv}(U\cap F)\) in the reduced convex hull. This is a proper face of dimension at least one, or the entire reduced hull. Distinct old facets can map to the same reduced exposed face of this kind at most twice: the common reduced face contains two distinct labels, so the old facets share their segment. In a three-dimensional convex hull, distinct facets can share a positive-dimensional segment only along a common actual hull edge, and every such edge has exactly two incident facets. This also covers the case that the two labels lie strictly inside an old facet, since then they cannot be shared by any different facet at all.

If the reduced hull is 3D, the sum of labelled incidences over its proper facets and edges is at most \(12|U|\). In detail, the true vertices contribute \(2e\) facet incidences and \(2e\) edge incidences, where \(e\le3v-6\) is the edge count of its planar graph on \(v\) true vertices. An additional label in a relative edge interior contributes three incidences (one edge, two facets), a facet-interior label contributes one, and an interior label contributes none. The entire-hull face cannot arise in this full-dimensional case because an old supporting plane cannot contain the reduced full hull. If the reduced hull is 2D, proper exposed faces of positive dimension are polygon edges and their total label incidences are at most \(2|U|\); including the entire reduced hull adds at most \(|U|\). Dimension one contributes only the entire segment, and dimension zero contributes nothing. Multiplying these bounds by the multiplicity at most two proves (3). The proof does not require the reduced velocity hull to have the same face cap or to exclude newly exposed collinear labels.

Make a finite bipartite capacity problem: label \(a\) requires \((d_a-24)_+\) exemptions on distinct incident old facets, every facet allowing at most one exemption. For any set \(T\) of labels of positive demand, Hall's required inequality is
\[
 \sum_{a\in T}(d_a-24)
        = \sum_{F\in\mathcal F}|F\cap T|-24|T|
        \le \#\{F:F\cap T\ne\varnothing\}.
\]
The final inequality is exactly (3) after subtracting one per nonempty term. Replacing each label by that many copies gives ordinary bipartite matching Hall inequalities, as every copy of one label has the same neighbors. Consequently all demands can be matched to different facets. Exempt the corresponding label in each matched facet; any unmatched facet may arbitrarily exempt one of its labels. Every label is then responsible at most \(24\) times. In particular any pair or larger set of distinct labels in one such velocity facet contains a responsible label.

For each fine label \(a\) in macro \(i\) form its **forbidden macro list** by including \(N_i(v_F)\) from (2) for every charged facet \(F\) in which it is responsible. This adds at most \(3\cdot24=72\) other macro labels. In a two-dimensional velocity hull, instead give *every* label the lists from its two opposite whole-plane normal rays, adding at most six. In dimensions zero and one no such list is needed: the velocity stock has at most two labels by the stated edge-interior assumption.

Also color the actual velocity-hull edge graph at each macro with at most six colors. In three dimensions the true vertex graph is planar, so its degeneracy at most five suffices; a planar polygon is a cycle. Labelled nonvertices not on edges are isolated for this graph and can have any color. The zero- and one-dimensional cases use a trivial graph on at most two labels. Because velocity edges contain only their two true endpoint labels, any pair maximizing on a one-dimensional exposed face has different local colors.

## 4. Fractional independence and logarithmic weak coloring

Enlarge each label's forbidden macro list by including all of its source macro's \(H\)-neighbors. Thus the lists have size at most \(L=\Delta+72\), never including the source itself. Choose each macro independently active with probability \(1/2\), and choose one global local color uniformly from the fixed six colors. Retain a fine label exactly when its source macro is active, every macro in its forbidden list is inactive, and its assigned local edge-graph color equals the chosen local color.

Consider a true fine facet meeting at least two different macros. For arbitrarily small scales a counterexample sequence has a constant finite label set and outward unit normal converging to a true outward limit \(n\). The macro support inequalities imply every participating macro is exposed at this limit; differences of fine labels in the same macro divided by \(\epsilon\) imply every selected velocity maximizes the projected objective at that macro. At any participating macro \(i\) the projected normal is nonzero: a normal proportional to \(p_i\) cannot support two distinct old unit sphere points at a maximum.

If the fine facet uses distinct macros only, the four or more macro labels are exposed in a proper old face. By simpliciality it is exactly an old tetrahedron, which contains an edge of \(H\). The two endpoint macros cannot both contain retained labels due to their \(H\)-neighbor forbidden lists.

Otherwise take a macro containing two or more of the facet's selected labels. Their distinct velocities cannot all maximize at a zero-dimensional face. In a full-dimensional velocity hull, a proper exposed one-dimensional face consists only of its two endpoint labels by hypothesis, and their local colors differ. If instead a two-dimensional facet is exposed, the selected repeated labels include a responsible one by §3. The participating other macro belongs to the unique old normal's set \(N_i(v_F)\) by §2, which is in that responsible label's forbidden list, so both cannot be retained. In a two-dimensional velocity hull a proper maximizing edge is handled by the local coloring; the whole-plane maximizing case uses one of its two perpendicular-direction forbidden lists. The dimension-one case has at most two labels of different colors; dimension zero cannot repeat. These alternatives exhaust possible proper cross-facet limit configurations. By compactness and finiteness, for all sufficiently small scales no actual cross facet escapes them. This guarantee is simultaneous for all choices of active macros and local color because it is a statement about the finite facet label sets and their structural alternatives.

Each individual label is retained with probability
\[
                        \frac16\,2^{-1-|T_a|}
                               \ge \frac{2^{-L-1}}6,           \tag{4}
\]
where \(T_a\) is its forbidden list. For any nonnegative fine-label weights, the expected retained weight is therefore at least this fraction of the total. Some outcome attains that lower bound, proving the asserted weighted independent fraction and fractional chromatic bound \(6\cdot2^{L+1}\). No cardinality balance, bounded local face degree, or uniform fine-label weighting is assumed.

To get a logarithmic ordinary weak coloring, use a family of macro activation sets that realizes, for every possible pair consisting of a macro \(i\) and a forbidden set \(T\) of at most \(L\) other macros, some activation containing \(i\) and disjoint from \(T\). Such a family of \(O_L(\log(m+1))\) activation sets exists by the elementary union bound: there are at most \((L+1)m^{L+1}\) patterns for \(m\ge2\), and an independent fair-bit activation realizes any one pattern with probability at least \(2^{-L-1}\). Taking at least
\[
     \left\lceil 2^{L+1}\big((L+1)\ln m+\ln(L+1)+1\big)\right\rceil
\]
independent activations makes the probability any pattern is missed less than one. Assign each label one successful activation index for its own source and list, and use the ordered pair (activation index, local color) as its weak color. A monochromatic cross facet would be wholly retained by using that activation and that local color, contradicted by the preceding proof. The logarithm depends on macro count, not the fine stock size.

## 5. A literal example where charged-face exclusion is necessary

One can force an actual strict cross tetrahedron which cannot be excluded merely by the local velocity-edge graph and the macro edge cover.

Take the rational positive-axis stereographic cyclic-4 macro stock from the bounded-contact normal-edge packet, with sufficiently many macro vertices. Its cycle of consecutive macro pairs is a degree-two edge transversal of every old tetrahedron. Choose a nonconsecutive actual old edge \(e=\{i,j\}\). Choose a rational normal \(n\) in the relative interior of its normal cone, e.g. a positive sum of old outward facet normals containing that edge. It exposes exactly \(i,j\). Put \(h=n\cdot p_i=n\cdot p_j\), \(v=n-hp_i\), so \(v\in p_i^\perp\setminus\{0\}\) and \(n\cdot v>0\). Take a planar rational polygonal velocity ring in
\[
                         W=p_i^\perp\cap n^\perp
\]
with eight or more vertices in convex position, and add one apex on the negative \(v\) ray. The ring is a large proper velocity facet, with optional interior labels. Choose three noncollinear ring vertices that are pairwise nonconsecutive, and use one singleton label \(p_j\) in the other macro; all other macros can also be singleton.

There are literal rational fine paths with precisely these four labels on one strict supporting hyperplane \(n\cdot x=h\). Write \(c=h n/\|n\|^2\) for the orthogonal center of the sphere section, \(R^2=1-\|c\|^2>0\). For the three chosen ring tangent vectors \(w\in W\), take the exact small sphere-section paths
\[
  x_w(\epsilon)=
    c+\frac{1-\epsilon^2\|w\|^2/R^2}{1+\epsilon^2\|w\|^2/R^2}(p_i-c)
      +\frac{2\epsilon}{1+\epsilon^2\|w\|^2/R^2}\,w .
\]
They have norm one, satisfy \(n\cdot x_w=h\) identically, and have first-order velocity \(2w\). For other ring labels use ordinary inverse stereographic paths at \(p_i\) with tangent argument \(\epsilon w+\epsilon^2\delta v\), choosing \(\delta=(h\|w\|^2-1)/(n\cdot v)\). Their supporting score relative to \(h\) has strictly negative second-order coefficient \(-2\), while retaining the same first-order velocity. The apex has negative first-order score and all outsider macros have an original strict gap. Thus for sufficiently small \(\epsilon\) the selected three labels and \(p_j\) form an actual strict supporting tetrahedron: their two independent first-order within-ring differences span \(W\), and the macro chord has nonzero scalar product with \(p_i\), so is linearly independent of \(W\).

No two selected ring labels are adjacent in the velocity hull edge graph, and the chosen macro pair is not in the degree-two \(H\). This facet is instead excluded specifically by the charged-face forbidden-macro mechanism. The companion exact replay includes this literal support and verifies all its outsider inequalities, as well as every other actual cross facet of that stock.

## 6. Independent controls and limitations

The literal native replay constructs several true rational sphere banks. It computes all actual macro and fine facets by exact homogeneous integer cofactors, computes the velocity hull facets and their true edge graph, solves the finite exemption matching, evaluates the precise ratio formula (1) and checks every resulting old exposed support set. It then exhausts all \(2^m\) macro activation sets and six local colors on the small actual banks, confirming every actual cross facet is excluded and every label's activation count matches (4). The high-degree pyramid velocity control includes more than fifty labels, a true vertex incident to fifty old velocity facets, and a large proper facet containing a labelled nonvertex. Its bounded responsibility matching genuinely requires many exemptions; in this stock the optimum maximum responsibility load is only three. Small-stock Hall inequalities are exhaustively tested, and many arbitrary large-stock subset inequalities are checked independently.

This removes one substantial degeneracy assumption from the one-step architecture but does not produce a general C6 obstruction. In particular, repeating a weighted-fraction selection at each of logarithmically many levels can itself lose a polynomial fraction of the labels. The bounded-contact normal-edge graph theorem gives a much stronger additive-depth loss in its narrower scope. Extending that additive-depth property to arbitrary large velocity-face ties, or treating dense one-dimensional velocity-edge labels without forbidding entire macro subtrees, remains separate.
