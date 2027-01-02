# Exact deletion decoder for split-bounded rank words, and true convexity rigidity of down-closed type stocks

Let L=n−2 and let p,q≤L be nonnegative integers with p+q≥L. Consider any family of distinct Ferrers ideals in [p]×[q] whose actual bounding width u plus height v satisfies u+v≤L+1. Write the boundary word in the same convention as the ordinary ETV rank-word deletion Hall conjecture (reverse row widths, H crossings, V row steps, pad unused H at the end).

**Theorem A (pure combinatorial decoder).** Every such ideal has an injectively assigned subsequence of its own padded word of length L, obtained by exactly p+q−L deletions. On the complete family of box-bounded ideals this is a bijection to all words of length L with H grade j in [L−q,p]. Thus its cardinality is exactly sum_{j=L−q}^p binom(L,j).

Proof by recursion on p+q−L. At equality p+q=L, all words already have the desired length and are distinct. If p=0, only the empty ideal exists, with word all V; the total-budget and p,q≤L conditions then give equality, so this edge case is covered.

Otherwise let d=p+q−L≥1. For an ideal of actual width strictly less than p, the word's final H is unused padding. Delete that letter and recurse with budgets (p−1,q) and the same L. Its output H grade is then at most p−1.

For an ideal of full width p, box-boundedness gives height≤r=L+1−p. This satisfies 1≤r≤q since p≤L and d≥1. Its first q−r V letters are unused empty bottom rows, all occurring at the beginning of the word. Remove these, and remove its final V (a full-width word ends in V). The result has p H and r−1 V, hence length L and grade p. These are exactly d deletions. This rule is injective within the full-width branch, since one recovers its original word by prepending q−r V and appending V. Its output grade is disjoint from the other branch. For the complete family, every grade-p word has such a preimage, and the inductive branch covers all lower grades in the allowed range. This proves both injection and bijection. QED.

Baek–Balko, *The Erdős–Szekeres Conjecture Revisited*, SoCG 2025, Lemmas 9–10 and Theorem 4, already established the split-polygon cardinality by counting exactly these box-bounded ideals, https://drops.dagstuhl.de/storage/00lipics/lipics-vol332-socg2025/html/LIPIcs.SoCG.2025.13/LIPIcs.SoCG.2025.13.html. We do not claim their count is new. The additional per-ideal decoder is the point here: it matches precisely this newer raw rank-word deletion Hall formulation. In particular every actual stock with no outgoing split n-gon satisfies the deletion-Hall conjecture, independently of physical same-endpoint convexity.

## Theorem B (actual down-closed rank census)

Let P be actual strict GP ordinary geometry, with exact outgoing rank ideals. If its occupied type family F is downward closed under ideal inclusion (within any containing p×q rectangle), then, for |P|≥2,

maximum true convex size = max_{D∈F}(width(D)+height(D)).

In particular, if P avoids a convex n-gon, the bounding condition of Theorem A holds, so its entire rank-word deletion Hall conjecture and corresponding ETV bound follow unconditionally.

Proof. The upper bound is immediate: a true convex polygon with leftmost vertex x and rightmost vertex y is the union of an actual x→y cup and cap, whose lengths are each at most the respective outgoing maxima at x.

For the opposite direction, take any occupied ideal D with width u,height v. If it is nonempty then u,v≥1. The hook W=(u,1,...,1) with v nonzero rows is contained in D. Because F is downward closed, the actual labels of W, the empty ideal, and all intermediate canonical row and column hook types are present. More explicitly the row path removes the last row, then next-to-last, down to the first row; the removed U ranges are repeated singletons {1} followed by {1,...,u}, nondecreasing. Along every edge of this nested type sequence the larger ideal is earlier and its exact first-edge rank lies in the difference. Thus actual cap turns are forced (a cup turn would strictly decrease outgoing U along these consecutive edges). The row path is a real cap of v edges from W to empty. Dually the column path removes the rightmost columns one at a time, then first column; removed V ranges are singleton {1} followed by {1,...,v}, force actual cup turns. It is a real u-edge cup with those same endpoints. The union has exactly u+v vertices in real strict convex position. The maximum chosen nonempty D exists for |P|≥2. This proves equality. For a singleton the type sum is zero and convex size one, a separate harmless boundary case.

The proof actually only needs the hook witnesses for a maximizing type, rather than full downward closure. This pinpoints a missing-type phenomenon for arbitrary non-split stocks: any type with a large bounding box but no corresponding large true convex polygon must have at least one missing canonical hook type, or a missing hook source itself. It does not prove that distinct large-box types can be charged injectively to such missing types.

## Hereditary realization within a downset census
If a subfamily S of actual occupied outgoing types is itself downward closed, retain exactly its corresponding labels. Their new outgoing ideals can only shrink pointwise. Each new ideal is still in S because S is downward closed; they remain distinct by rank separation. Thus the finite map S→S is a permutation. Summing areas forces pointwise equality rather than strict shrinkage. This exact rank-preservation fact is the ordinary full-type version of the previously studied cone locality. In particular arbitrary downsets selected from a full physical cup-cap stock realize their type family exactly, and Theorem B applies.

The theorem is not universal: actual no-n stocks can have large split ranks and holes in their type census. It proves a clean rank-closure subclass of the original raw deletion matching, without assuming the false arbitrary grade partition shortcut.
