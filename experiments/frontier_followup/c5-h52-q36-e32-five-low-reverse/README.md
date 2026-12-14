# H52, Q36, E32: five low sites force four low sites under every heavy extension

Let R span 28 edges on eleven sites, with exactly five sites D of internal degree four. In the [linked-core setting](../c5-h52-q36-e32-degree4-at-most4/README.md), any exterior site x with four contacts in R must meet **exactly two** members of D. Consequently **each** such extension has four degree-four sites on twelve vertices. These are conditional necessities, not examples.

Indeed four-contact sites exist because five exterior sites with at most three contacts each, spanning at most eight edges, would bring the total to at most 51. If L is the set of degree-four sites in R+x then |L|=1+5−|D intersect N(x)|. Thus 2≤|L|≤4. It suffices to exclude the cases |L|=3 and 2. From the 299 eleven-cores with |D|=5, grow S as in the linked-core proof for those two sizes, giving 1,201 and 190 classes respectively. Extend these by its six four-site patterns. Crucially there is no maximality assumption on S: explicitly substitute the threshold 5·13^7−1 to admit every valid twelve-set with at most four low sites. The leading base-13 digit is exactly the low count, and the independent and minimum-degree checks still apply.

The resulting 47 labels reduce to 14 classes, none passing the linking equations.

Run `sh replay.sh` with sibling packets present. COUNTS starts with the number of eleven-cores and continues with growth rows, extension row and postprocessing as in the linked-core proof.
