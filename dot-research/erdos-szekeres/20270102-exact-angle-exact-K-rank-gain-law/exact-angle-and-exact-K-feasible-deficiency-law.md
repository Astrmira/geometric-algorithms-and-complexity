# Exact angular and exact convex maxima: complete feasible fixed-deficiency gain law

Corollary to fixed-b-deficiency-exact-firstheight-gain-law.md and the positive-gain exact-saturation supplement. This concerns the stronger class in which the actual maximum rotated ordinary cup length is exactly b and the actual maximum convex subset cardinality is exactly a prescribed integer K>=b+2. The ordinary x-cup and negative-only cup remain at most two and one edge respectively.

Fix b>=2, B=b-1, M=binom(B+2,2), Dmax=M-(B+2). Retain N={c_P<=b} and d2=M-|N|.

**Theorem.** These exact angle-and-convex saturation requirements are feasible precisely for

    0<=d2<=Dmax+1.

For every feasible fixed b,d2 and every integer K>=b+2, the maximum actual original incoming firstheight gain is the same value as in the established fixed-upper-budget law: floor((sqrt(8*d2+9)-3)/2) when d2<=Dmax, and zero at d2=Dmax+1.

## Necessity and gain upper bounds

The previous general upper law holds for this stricter class. If d2>Dmax+1, then |N|<B+1=b. The first external label (if any) would have to end a real ordinary cap using at least b preceding N labels, impossible. Thus P=N has fewer than b labels. It cannot have a rotated cup of b edges (which requires b+1 labels), nor any convex subset of the prescribed larger K. Hence exact saturation is infeasible.

## A general terminal extension preserving N and all signed angle ranks

Given an existing genuine stock, append one new label Q after every old x-coordinate and below every old y and every extrapolated old pair line at x(Q). Every new triple ending Q is a strict cap. As proved in the positive-gain saturation supplement, this preserves no-four-cup, negative-only cup length<=1, and the pure positive cap maximum. If the existing stock has an attained positive B-cap, reversing it and continuing to Q in rotated order attains the rotated cup length b=B+1. The rotated upper bound remains b. Every later such extension repeats the same reasoning, so exact rotated b persists.

The ordinary maximum cap length increases by exactly one (append Q to an attained old cap; deleting Q from any cap loses at most one edge). A convex subset containing Q must have a one-edge lower hull and hence consist entirely of an ordinary upper cap, because every new triple ending Q is cap. Thus its maximum size is the new maximum ordinary cap size. If the old convex bound was at most this size, the full new stock attains exactly that size. We can therefore increase exact true convex cardinality one at a time indefinitely, with each appended point remaining external once the new ordinary incoming cap cardinality exceeds b. Old incoming ideals never change on this terminal-only extension.

## Attainment for every feasible deficiency

* **Positive branch d2<=Dmax, positive predicted gain.** Start with the actual fixed-b,d2 sharp stock of the previous theorem. Its ordinary cap length b and positive cap length B are attained. The first terminal extension above has c(Q)=b+2>b, so it preserves N and all gains, and makes actual rotated maximum b and true convex maximum b+2 exact. Repeat the terminal extension K-(b+2) further times to achieve the prescribed K exactly.

* **Zero branch at d2=0 or 1.** Start with the full ordinary triangular all-low stock of the earlier high-slope-prefix construction. Its actual pure positive and ordinary cap lengths both equal B (positive maxcap attainment follows inductively by prepending one prefix label to the previous positive cap, starting at a singleton). Retain all B+1 vertices of one such cap. If d2=1, delete any one other label; one exists because M>B+1 for B>=1. This is still all-low, its exact two cap maxima remain B, and its size is M-d2. Its zero gains are automatic.

* **The final feasible deficiency d2=Dmax+1.** Use just B+1 vertices of any strict positive cap as the original all-low stock. This has precisely |N|=B+1 and both actual cap maxima B, hence zero gains. (At B=1 this overlaps the zero d2=1 case.)

In both zero-branch constructions add two successive terminal extensions. The first gives ordinary cap length B+1=b, with new c=b+1>b, hence is external and preserves N; it also gives exact rotated b. The second gives ordinary cap length b+1, so exact true convex maximum b+2, and is likewise external. The old all-low stock's true convex maximum was at most B+2 from its ordinary upper/lower chain bounds; after the first terminal addition any convex subset containing it is a cap of size at most B+2, and after the second this rises to B+3=b+2, attained. Thus the exact K_min holds without ambiguity. Subsequent terminal extensions increase K one at a time as above, with no change in d2 or any incoming rank gain.

These cases cover every d2 up through Dmax+1. All constructions are rational (integers are available after scaling and choosing successive integer terminal coordinates sufficiently far below all old pair lines). No additional information about feasibility of particular high-column signatures or any original count overage is asserted.