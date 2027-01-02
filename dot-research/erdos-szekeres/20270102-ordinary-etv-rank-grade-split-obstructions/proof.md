# Actual rank-grade split obstructions, distinct from the open deletion-Hall conjecture

The recursive high/low decomposition theorem uses a disjoint grade interval split. It should not be assumed that arbitrary real stocks have such a cut or that the exact full child rank words always embed in the parent words. The following two small actual GP examples separate those assumptions. All ranks count edges.

Fix no convex n-gon, global cup≤p,cap≤q, d=p+q−n+2≥2. A rank-admissible grade partition consists of two nonempty disjoint parts A,B and an integer h∈[n−2−q,p−1] such that U(A)≤h, V(B)≤n−3−h. The other two budgets are inherited. The child padded rectangles (h,q) and (p,n−3−h) have total at least n−2 and disjoint output H-grade intervals. In a low-vs-high x-consecutive split one may exchange the names of A,B (equivalently use a cap-grade split).

An embedding-admissible split additionally requires, for every label, the entire child's exact rank boundary word in its new padded rectangle to be a subsequence of its particular original global rank word. This is the simple sufficient induction condition from the high/low join proof. It is stronger than eventual decode success and stronger than mere rank-admissible partition.

## 1. No x-consecutive rank-admissible split
Take six integer points P=((0,0),(1,1),(2,4),(3,5),(4,3),(5,2)). All triple determinants are nonzero, with actual global cup p=2, cap q=3, maximum convex size4, so n=5,d=2. For the consecutive cuts after indices 1,2,3,4,5 (number of labels on the left), the local rank pairs (cup,cap) are respectively:

(0,0)|(2,3); (1,1)|(2,2); (2,1)|(2,1); (2,2)|(1,1); (2,3)|(0,0).

In a left-low-H-grade split with cutoff h, the admissible interval is [max(U_L,n−2−q),min(n−3−V_R,p−1)]. For these five cuts it is respectively [0,−1],[1,0],[2,1],[2,1],[2,1], all empty. In the exchanged direction the cap-grade interval is [max(V_L,n−2−p),min(n−3−U_R,q−1)], giving [1,0],[1,0],[1,0],[2,1],[3,2], also all empty. Therefore no x-consecutive partition satisfies the bare rank condition, regardless of its word embeddings or later recursion.

Nevertheless the actual global rank words are HHVVV,HVVVH,VHVVH,VVHHV,VVHVH,VVVHH, and their distinct two-deletion output words can be chosen as HHV,HVH,HVV,VHH,VHV,VVH. Hence the broader deletion-Hall conjecture holds on this example.

## 2. Arbitrary nonconsecutive rank partition need not embed whole child words
Take seven integer points Q=((0,0),(1,1),(2,7),(3,4),(4,5),(5,3),(6,2)). Again they are actual strict GP with p=2,q=3, max convex size4, n=5,d=2. There are seven labels, exactly the ETV proposed count at these parameters. Direct exhaustive evaluation of all 126 nonempty proper index subsets A and both possible h=0,1 shows that there is exactly one rank-admissible oriented grade partition:
A={0,1,5,6}, B={2,3,4}, h=1.
Its child local budgets are (1,3) and (2,1), summing to 4 and 3, so each child deletes at most one letter and needs no further decomposition.

But at label index1 the child's padded word is VHVV, while its global word is HVVVH. The former cannot be a subsequence of the latter (its H must follow a V and precede two more V's; neither global H can do that). Thus even among all arbitrary index partitions there is no rank-admissible split with the stronger full-word embedding condition. The exact native checker enumerates all subsets/h values and records this sole failure, using actual rank DP on the induced substock.

The actual seven global rank words are HHVVV,HVVVH,VHVHV,VHVVH,VVHHV,VVHVH,VVVHH. They do admit distinct two-deletion outputs HHV,HVH,HVV,VHH,VHV,VVH,VVV, so once again the broader Hall statement is not refuted. Indeed the rank-only grade partition itself exists. The obstruction is specifically to using the *entire padded child word* as an intermediate subsequence, not to a clever direct decoder, a rank-only nonconsecutive partition, or the ETV bound itself.

These examples clarify the limitations of the sufficient recursive architecture. They do not establish that the unrestricted rank-only nonconsecutive partition always exists; nor do they use the deletion-Hall conjecture as a proven theorem.
