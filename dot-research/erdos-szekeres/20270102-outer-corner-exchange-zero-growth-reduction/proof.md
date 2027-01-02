# Outer-corner exchange in reverse-F trees and the zero-growth reduction

Unit scope. A real reverse-F0 tree is a finite distinct score
stock (a,c,d), a+c+d=0, in which the partial order
a ascending, c descending is exactly ancestry (descendants
precede their ancestors). For each subtree T_x, its true
role1/2 pair projection D_x is its finite Young downset in
positive integer coordinates (decreasing height,increasing
height). We use the previously established restricted-list
pair coloring criterion: any legal coloring assigning x a
cell of D_x and distinct colors to every ancestor/descendant
pair gives the true canonical co-point volume bound V>=n.
D_child is contained in D_parent. Siblings are cross
F0-incomparable and their entire d intervals are separated.
Adding a common F-dominating root x lying below the entire
d range of a child adds the upward width-shift v+(1,0)
to the enlarged true pair body for every child cell v;
above gives v+(0,1). These are proved earlier.

## 1. General rooted tree downset-list coloring

Consider ANY rooted tree of nested downsets D_x (each
child's list contained in its parent's), not necessarily
realizable by geometry. Each node must receive a color
in its list, distinct from every ancestor's color. Let T
be a subtree rooted at x and D=D_x. An omission set
S subset D is feasible if there exists legal coloring
of T omitting every color of S. Denote this hereditary
family by O_T. The compulsory core is

                 K_T={c in D : {c} notin O_T}

when T is colorable. A colorable tree is mandatory-full
if K_T=D; equivalently O_T={emptyset}, or every legal
coloring uses every color.

**Outer-corner recurrence.** For every downset allowed
budget L subset D, the tree can be colored using only L
if and only if there exists a maximal cell c of L such
that every child can be colored using only L minus c
(intersected with its own list).

Proof. Sufficiency takes c as root color and combines
the independent child colorings. For necessity begin
with any coloring in L whose root uses b. Choose any
maximal c>=b in L. No descendant uses b. If c!=b,
replace every descendant currently colored c by b.
These nodes form a mutual antichain and their lists
contain b by downward closure, since they contained c.
There is no conflict with other descendants because
b was unused there. Recolor root by c. The descendants
now omit c, and L minus c is a downset. This also shows
that one can take a maximal unused-budget corner along
each path recursively. For an allowed global downset
not contained in D, replace it by the intersection with
D first. QED.

The same replacement shows K_T is a downset: if
c is compulsory and b<=c were omittable, recolor
all nodes of color c by the unused b. That legal
coloring would omit c, contradiction. Therefore a
colorable T is mandatory-full if and only if all
maximal cells of D are compulsory.

Let O_j be the omission families of all children,
extended to D by treating every color outside the
child list as freely omittable. Put I=intersection
of these extended child families. This is hereditary.
The exact recurrence for arbitrary omission sets is

       O_T={S subset D : exists y in D minus S
                              with S union {y} in I}.        (1)

Indeed y is the root color and the children must
simultaneously avoid it and S. This is truncation by
one additional omission, without assuming I is a matroid.

## 2. Geometry forces exchange at every optional outer corner

**Theorem.** In a colorable real reverse-F0 tree, fix
any maximal cell c of its true D such that {c} is
feasible in O_T. Then for every nonempty feasible
omission S not containing c, there exists s in S with

                       (S minus {s}) union {c} in O_T.       (2)

Only maximal cells c of the true D are asserted to
have this exchange property. General omission families
need not be matroids (Section 5).

First note a crucial geometric fact: if a maximal cell c
of D_T belongs to the true body of a child, the actual
parent root x must have d_x inside that child's complete
d range. Otherwise the outside shift of c by (1,0) or
(0,1) lies in D_T and strictly dominates c, contradicting
maximality. Thus c belongs to at most one child's true
body, because child d ranges are disjoint. If it belongs
to one, call that child Y. Then c is also maximal in
D_Y (which is contained in D_T).

Prove the theorem by induction on T, simultaneously
with the following stronger intermediate fact:

    Every maximal cell c of D such that {c} is in I
    has the exchange property within I itself.

For a leaf I is the power set and the intermediate fact
is immediate. If c is in no child's body, it is freely
omittable in every extended O_j, so the intermediate
fact holds. Otherwise only Y's extended O_Y is affected
by adding c. Since c is maximal in D_Y and omittable
in Y, its child exchange property (induction) applies.
Given a nonempty S in I not containing c, if S∩D_Y
is nonempty, exchange one of these elements for c
in Y; this preserves all other child constraints,
because adding c changes none of their forbidden sets
and deleting s only relaxes them. If S∩D_Y is empty,
adding c is freely feasible in Y and remove any s.
This proves the intermediate fact.

Now let c be maximal and optional in O_T, hence
optional in I. If S in O_T is nonempty and lacks c,
choose some y not in S with E=S∪{y} in I by (1).
If y=c, any s in S can be removed from E, leaving
the required S minus s plus c, extensible by s
in I. Otherwise E lacks c, so apply the proven
intermediate exchange fact: there is u in E with
E'=(E minus u)∪{c} in I. If u=y, remove any s in S
from E', leaving the desired set extensible by s.
If u is an element s of S, remove y from E', leaving
the desired set extensible by y. In either case (1)
gives the claimed exchange in O_T. This completes
the induction. QED.

**Consequences.**

(i) If T is nonmandatory, then every maximal cell c of
D that is not compulsory in any child is also not
compulsory in T. Indeed it is optional in I. Because
T is nonmandatory, (1) provides an I-set of cardinality
two. The intermediate exchange fact puts c in a
two-element I-set (if it was not there already), making
c optional in O_T. Contrapositively a compulsory
maximal cell of a nonmandatory T is compulsory in
some child. It is also maximal in that child's D.

(ii) Every compulsory maximal cell of the true D of
a colorable tree lies in the true D of some smaller
or equal mandatory-full descendant subtree: if the
current subtree is already mandatory-full, stop; otherwise
apply (i) and pass to the child, retaining maximality
and compulsoriness. Finite descent terminates. No
assertion is made for a general internal compulsory cell
not maximal in the actual pair body.

(iii) If a minimal uncolorable real reverse-F tree exists,
every child is colorable and every c in D must be compulsory
in some child (otherwise use c as root color and child
colorings omitting c). Applying this to each maximal c
and the geometric fact above forces ALL maximal cells
to be in the same unique inside child Y, and compulsory
there. By downward closure of K_Y and of D, and D_Y⊆D,
we obtain

                    D(T)=D(Y)=K_Y.

Thus Y is a true mandatory-full child whose true
pair body does not grow after appending its common
F-dominating parent root x (D(Y)⊆D(Y+x)⊆D(T)=D(Y)).
In particular proving strict growth for all actual
mandatory-full subtrees would establish all real
reverse-F tree colorings, without an arbitrary
nonmandatory supplier join theorem.

## 3. All positive-new-cell cases of mandatory-full growth reduce
##    to earlier tight supplier merging

Write D=D(T), and M=union_j D_j of immediate child
true pair bodies. Suppose T is mandatory-full and
D differs from M. Then

                            D=M∪{c}                         (3)

for a single color c: only the root can use a color
outside M; every legal coloring must use every color
of D. Moreover in EVERY legal coloring root color
must be c, and choices of child colorings are completely
independent (none can use c). For every v in M some
child must have v compulsory, else choosing independently
child colorings omitting v and using c at the root
would omit v in T. Hence M=union of the child compulsory
cores. It follows that for each maximal v of M, v
is compulsory in some child and maximal in that child's
true D. Apply consequence (ii) to find a true mandatory-full
descendant support subtree whose true body contains v.

Select one such support subtree for each maximal v of M,
and among the selected subtrees keep inclusion-maximal
ones (duplicates removed). These are all proper subtrees
of T, pairwise non-ancestral; they have cross F0
incomparability and strictly separated d intervals.
Every removed support lies within a retained one, so
the union of retained true pair bodies is exactly M:
they cover its maximal cells, and each body is contained
in an immediate child's body. The actual parent root x
dominates them all in F order. Intermediate unselected
nodes do not hinder interval-profile dominance in the
whole host T.

Assume inductively that all proper true mandatory-full
subtrees admit an interval-profile dominated virtual
sequence of length equal to their true pair-body area.
This is the earlier tight growth certificate. In our
selected support subtrees their virtual diagrams are
therefore the full actual diagrams (by the reverse-rank
injection, or the RSK containment theorem).
Apply the prior tight supplier merge proof to this
family of selected supports and the actual common
dominating root x. This application needs only their
separated ranges, interval-profile dominance and
the global area relation (3), not that the supports
are literally immediate children. Specifically:
- If the assigned Pareto maximal corners have no
  width inversion in increasing d order, the ordered-strip
  tight crops and rank trims give a virtual sequence of
  complete M length, to which x is appended.
- Otherwise every inversion creates a distinct true
  cross cell outside M. By (3) there is exactly one.
  Its adjacent Pareto corners differ by (1,-1);
  all other maximal corners must lie in the unique
  support child containing d_x, by the exterior shift
  condition. The same one-cross proof uses a tight
  rectangle crop from one supplier and the two-sided
  rank merge of the other, giving length at least |M|.
  Appending x gives length at least |M|+1.
All virtual pair cells are in the actual D of T,
so the length is exactly |D|. This is the required
full tight virtual growth certificate.

**Reduction of arbitrary mandatory-full growth.**
If a minimal mandatory-full subtree lacking such a
certificate exists, it therefore has ZERO new cells
relative to the immediate child-body union, D=M.
Every maximal D cell lies in a child, hence by exterior
shifts all lie in one same inside child Y. Consequently
D(T)=D(Y), and Y is strictly inside for the root d
value. Y cannot itself be mandatory-full: the smaller
mandatory-full induction certificate would enlarge its
body on adding x, contradicting D(T)=D(Y). Thus the
only remaining induction obstruction is

       T mandatory-full, D(T)=D(Y) for a unique
       inside immediate child Y, and Y nonmandatory.

This is much sharper than requiring arbitrary nonmandatory
virtual Young-diagram supplier unions. It is still an
actual unresolved case, and does not prove the whole
reverse-tree statement or the general co-point conjecture.

## 4. Border confinement in the remaining zero-growth case

In the case D(T)=D(Y), let W,H be the true maximum
decreasing/increasing chain heights of Y (axes of D).
Let w0 be the largest row index whose row length is H,
and h0 the length of row W. For every other child Z
strictly lower in d than Y, its true maximal width W_Z
satisfies W_Z<=w0: a decreasing chain of height W_Z
in Z and increasing chain of height H in Y are
compatible at the gap, yielding (W_Z,H) in D(T)=D(Y).
Also H_Z<=H. Thus its entire pair body is inside the
full top-height rectangle [w0]×[H]. For every child
Z higher in d than Y, analogously (W,H_Z) in D forces
H_Z<=h0 and W_Z<=W; its body is contained in the full
bottom-width rectangle [W]×[h0]. This does not require
virtual sequences. These two border strips contain all
colors of every non-Y child; the remaining zero-growth
case may be attacked via the omission complex of Y
restricted by constraints inside these strips.

## 5. Actual omission matroid obstruction (nine roots)

Notwithstanding Section 2, all optional colors of a tree
need not have exchange. Consider two F chains in true
separated d ranges with internal scalar permutations

             A=(2,0,1,3),
             B=(10003,10001,10002,10000).

Give A roots scores (1000+100i,-1000-100i-d,d)
and B roots (100i,-100i-d,d) in listed order. Append
actual common parent x=(10302,-10301,-1).
These nine roots have distinct every score and sum zero;
F0 ancestry is exactly two chains of length four under x.
Their true child diagrams are respectively rows (3,2)
and (2,2,1), and each has its largest tight chain prefix
of three nodes with diagram K={(1,1),(1,2),(2,1)}.
Thus each can omit any one of its two other colors,
but neither can omit both. The actual parent diagram
has rows (3,3,2,1), nine cells.

The root omission family has inclusion-maximal feasible
omission sets of different sizes. Two specific bases are

    S={(2,2),(3,2),(4,1)}                    size 3
    T={(1,3),(2,3),(3,2),(4,1)}              size 4.

Proof by explicit child quotas: all colors in K are
compulsory. Up to freely omittable colors outside the
two child diagrams, their simultaneous omission family
permits at most one color among {(1,3),(2,2)} and
at most one color among {(3,1),(2,2)}. If (2,2)
is omitted, neither (1,3) nor (3,1) can be omitted.
There are the three colors (2,3),(3,2),(4,1) outside
both child diagrams, all freely omittable in I.
Hence I has maximal sets of respective sizes 4
(using (2,2) and all three free) and 5 (using (1,3),
(3,1), all three free). By (1), S is feasible using
its missing free (2,3) at the root, and T is feasible
using its missing (3,1) at the root. Neither can be
extended by one more omitted color, because that either
violates a child quota or produces a maximal set of I,
which by (1) is no longer an O_T member. These bases
violating purity disprove the matroid simplification
for real tree omission families, not the weaker exchange
at true maximal corners proved above.

Prior dependencies: true reverse-tree and exterior growth
packet manifest SHA256
183f0701b54142af15523fb36691ba348db57c2eb065e8a922ca9f9ae74637d6;
full tight supplier merge (ordered strip and one-cross)
manifest SHA256
2d492460088f0b759f500389c3e5f157df3be65788550872d67e32f39c9141d8;
interval virtual full-growth certificate manifest SHA256
f8df1017c0ce4bec07a9ac4f683228b2e21f54814e665748d9ac13406cc19944.
