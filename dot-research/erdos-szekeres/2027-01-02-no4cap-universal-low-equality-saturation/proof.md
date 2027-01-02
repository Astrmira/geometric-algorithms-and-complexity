# Any single higher-cost point can be relabeled to cost at most five

Let P be a finite actual GP no-four-cap stock with arbitrary legal labels and exactly one point p of cost t_p>=3, every other point cost one or two. Use full-stock actual backward states lambda,e with S_i=E_i−t_i, S_i<=lambda_i<=e_i<=E_i. Assume p lies in a regular row y=lambda_p<D. In particular this is forced if the low mass equals D+1 by the earlier full-stock low equality saturation lemma (tail low mass already one).

Keep all other coordinates and labels fixed. Define the smallest requirement for p's incoming label and the largest allowed outgoing S as

    E_min=max(u_p, max_{i<p}(S_i+H_ip−1)),
    S_max=min(D−v_p, min_{j>p}(E_j−H_pj+1)),

with empty incoming/outgoing sets omitted. We prove E_min<=y+4, S_max>=y−1, so E_min−S_max<=5.

## 1. All earlier low e scores are at most y+2

If e_p=lambda_p=y, no earlier point can have lambda>=y: it would have a type-two edge to p, forcing e_p>=e_h+1>=y+1. Thus every earlier low h has lambda_h<=y−1 and e_h<=lambda_h+t_h<=y+1, even stronger.

Otherwise e_p>y. The established first-next-row witness gives some r after p with lambda_r=y+1. Because p is the only high-cost point, r is low and e_r<=y+3. For any earlier point h<p (all low):
- If lambda_h>=y+3, its edge to r is type two, forcing e_r>=e_h+1>=y+4, impossible.
- If lambda_h=y+2, same type-two edge to r forces e_h<=e_r−1<=y+2.
- If lambda_h=y+1, it lies in r's same row before r; e strictly increases within row, so e_h<e_r<=y+3, hence e_h<=y+2.
- If lambda_h<=y, its low cost immediately gives e_h<=y+2.

Thus the claimed bound holds for every earlier h.

## 2. Incoming rank bound for E_min

A longest cup ending at p and starting anywhere earlier has a last predecessor h. From the singleton state at the cup start, pure cup extensions give its length minus one <=e_h, so u_p<=max_h e_h+1<=y+3 (the empty-start case u_p=0 is immediate).

For any fixed i<p choose an actual longest cup from i to p, with U_ip edge length and last predecessor h (possibly i). Its pure cup prefix yields e_h>=lambda_i+U_ip−1. Since S_i<=lambda_i and C_ip<=2,

    S_i+H_ip−1 = S_i+U_ip+C_ip−1 <= e_h+C_ip <= y+4.

Therefore E_min<=y+4. If e_p=lambda_p, the stronger predecessor bound similarly gives E_min<=y+3.

## 3. Outgoing bound for S_max

For any j>p, pure cup extension from lambda_p=y along an actual longest p-to-j cup gives E_j>=y+U_pj. Thus E_j−H_pj+1>=y−C_pj+1>=y−1. Also D−v_p>=D−2>=y−1 because y<D and v_p<=2. Hence S_max>=y−1.

## 4. Relabeling

Choose E'_p=E_min and t'_p=max(3,E_min−S_max), an integer in [3,5]. Set S'_p=E'_p−t'_p<=S_max and F'_p=D−S'_p. Then E' satisfies every incoming pair and u_p; S' satisfies every outgoing pair and v_p. All pairs not involving p and all other individual labels are unchanged. Also E'_p+F'_p−D=t'_p exactly. The same actual geometry is therefore legal with high cost at most five. In the stronger e_p=lambda_p case, high cost at most four.

Consequently if a stock with arbitrary high costs has low mass W_L=D+1 and at least one high point, keep all low points and any one high point, deleting every other high point. Geometry/ranks and old labels remain legal; full-stock low equality saturation forces the retained high point into a regular row. The above relabeling then produces a legal actual stock with all but one cost in {1,2}, and the one high cost in {3,4,5}, with weight exceeding D+1. Therefore it suffices to exclude these three finite single-high alphabets to prove a universal saturation theorem: a low min12 equality table cannot admit any additional legal point of arbitrary higher cost at the same budget. The cost-three case is already proved, and costs four/five are the remaining finite tasks. This lemma does not claim saturation before those cases are established.
