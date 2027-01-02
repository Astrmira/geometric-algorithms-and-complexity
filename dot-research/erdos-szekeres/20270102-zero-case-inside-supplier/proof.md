# The zero-growth mandatory case reduces to the single inside virtual supplier

This short theorem combines the true maximal-corner confinement,
mandatory support descent, and earlier RSK supplier merge. It concerns
the exact remaining zero-growth case of the previous full mandatory
certificate induction, not an unrestricted global virtual join.

**Theorem.** Let T be an actual colorable mandatory-full reverse-F0 tree
with root x, true pair body D, and unique inside child Y with
D(Y)=D(T)=D. Assume every proper true mandatory-full subtree of T has
an interval-profile dominated virtual sequence of length equal to its
true pair area. This is the induction hypothesis for the minimal
mandatory-full growth-certificate counterexample.

Suppose ONLY the inside child Y admits an interval-profile dominated
virtual sequence P of its actual roots and a legal restricted-list
coloring whose used set is contained in μ=λ(P). No virtual supplier
assumption is made for any other child of T. Then T admits a true full
interval-profile virtual sequence of length exactly |D|, and its
pair body strictly grows under any further common F-dominating root.

Proof. Append the actual x to P in F-increasing order. This is a
legitimate interval-profile dominated virtual sequence by the prior
one-parent extension lemma. Its RSK shape gains one box b, and the
new shape is contained in D(T)=D by RSK pair containment. In particular
b∈D minus μ. Choose a maximal c of D coordinatewise >=b. Then c is
outside μ since μ is a downset, and all Y used colors avoid c.

Every other child Z lies in a d interval wholly outside the inside
child Y, which contains the actual parent d_x. Consequently c
cannot lie in D(Z): the ordinary outside-parent one-axis shift
of that maximal cell would be in D(T) and dominate c, contradiction.
Thus c is outside the actual true bodies of ALL other children,
not just outside their chosen coloring sets.

Keep the given Y coloring, color x by c and independently color
each of the other child subtrees (these are colorable since T is).
Their local lists exclude c and they are pairwise cross
F0-incomparable with Y and with one another. In every variant
of this coloring, the used colors of Y are contained in μ and x's
only color is c. Since T is mandatory-full, every color v in
D minus (μ union {c}) must be compulsory in at least one other child:
otherwise each such child could independently choose a coloring
omitting v (including trivially when v outside its true body),
without changing the root or core colors, and T would omit v.

Put M=D minus {c}, itself a downset because c is maximal. For each
maximal v of M that is not in μ, choose a side child Z in whose
compulsory core v lies, as just established. The whole true body
D(Z) is contained in M, and v is maximal in M, so v is also
maximal in D(Z); this point is essential for applying the actual
compulsory support descent theorem. That theorem gives some
mandatory-full descendant subtree of Z whose true body contains v.
By the induction hypothesis this proper support subtree has a
tight virtual sequence of length equal to its true body area.
Its RSK diagram is therefore exactly its true pair body.

Retain only inclusion-maximal distinct selected support subtrees.
Their true bodies still cover the assigned maximal cells not in μ,
and they are pairwise nonancestral (cross F0-incomparable) with
strictly separated complete d ranges. All are outside Y, and
incomparable to Y, because they are within side children of x.
Together with P in Y their RSK diagrams thus have union exactly M:
each is contained in M, and every maximal M cell is either
in μ or in a retained support body. The actual root x
F-dominates every support root and every root of P.

Apply the already established RSK supplier ordered-strip /
unique-cross proof to these separated supplying stocks and root x.
That proof assumes only interval-profile virtual suppliers,
the union M of their RSK diagrams, true d separation and the
identity D(T)=M union {c}; the mandatory condition in the proof
was used to deduce this cardinality bound, which holds here
explicitly. It is not required that the selected supplying
subtrees be the immediate children, since unselected real
roots only enlarge the true interval height bounds, which are
used as upper bounds. Side supports have full diagrams and
legitimate own colorings, while Y has the assumed possibly
non-tight virtual μ supplier.

If there is no inversion among supplying maximal corners,
the Greene crops and ordered rank trims produce interval-profile
dominated virtual length >=|M|. If there is an inversion, exactly
one missing true cross cell is allowed by D=M union {c}, so the
prior unique-unit-cross argument applies; the rectangular
Adin–Roichman crop and two-sided mixed-rank merge likewise
produce length >=|M|. In either case append actual x. Its
virtual pair body lies in the true D, so length at least
|M|+1 and RSK containment force length exactly |D|. This is
the full virtual certificate, whose actual interval dominance
implies strict growth upon appending any further common
F-dominating root. QED.

**Consequence for the minimal counterexample:** In the prior
mandatory certificate induction, all positive-new-cell cases
were closed. A minimal remaining mandatory-full counterexample
must be zero-growth with unique inside child Y, itself
nonmandatory. It must in addition lack ANY interval-profile
dominated virtual sequence whose RSK diagram supports a legal
coloring of Y. One does not need to prove a universal arbitrary
nonmandatory shape join for every side branch. The new actual
obligation is specifically a virtual supplier for this inside
Y. This theorem alone does not close that obligation.

Dependencies:
- Outer-corner strong exchange and actual mandatory support descent,
  manifest a75c0fe8686ae4d66267dc5bafd733386dc5d81d85d14c075f181ff8b9fee2e1.
- RSK-budget containment and generalized supplier ordered-strip /
  unique-cross merge, manifest fddb42e94e86446739418a10e3c61f27f916382a2b0fb26658f0f04325f2e909.
- Earlier true parent interval extension and tight certificate tools,
  manifests f8df1017c0ce4bec07a9ac4f683228b2e21f54814e665748d9ac13406cc19944
  and 183f0701b54142af15523fb36691ba348db57c2eb065e8a922ca9f9ae74637d6.
