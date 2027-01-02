# Every maximum fee T>=3 has a two-point merger obstruction

This disproves the previous conjecture that an actual no-four-cap stock with at least two maximum-fee points always permits deleting one and lowering another's fee by one at the same budget. The family has exactly two maximum-fee points, so neither possible direction works. It does not disprove the weighted stretch conjecture or the independent max3 certificate.

## 1. Actual cusp and its exact ranks

Fix integer T>=3. Let M=6T+10 and S=2T(M+2T)+10. The cusp P has 2T+1 integer points in x order:

    L_i=(S i,S i^2), i=0,...,T;
    R_k=(S T+k,S T^2−M k+k^2), k=1,...,T.

The shared apex is point index T. Use indices 0,...,2T. Within either arm (including apex) all triples are cups. For i<T the slope from L_i to R_k is

    T+i − k(M−k+T+i)/(S(T−i)+k),

strictly between T+i−1/2 and T+i, since numerator ≤T(M+2T) and denominator≥S. Internal left slopes i+j are positive; every internal right slope is negative. Therefore a triple with two strictly left points and any right point is cup, while a triple with first strictly left and its last two at or right of the apex is cap. These are all types; no collinearity, and a cap's last two points are in the right arm, so no consecutive cap turns and no four-cap.

Exact U,C for i<j (edge-count conventions): within an arm U=j−i,C=1; for i<T<j, U=T−i,C=2. The mixed cup cannot have two points at/right of apex after a strictly-left point because that would be a cap, and the longest choice uses all left nonapex points from i plus direct last jump. A mixed cap of length two exists via the apex; no cap longer than two. Consequently prefix cup rank u_j equals j for j≤T and T for j>T, suffix cap rank v_i equals2 for i<T,1 for T≤i<2T and0 at final. Maximum cup length from i is T−i for i<T and 2T−i for i≥T. Even after deleting the apex, the maximum whole-block cup length remains T: choose all T strictly-left points then any one strictly-right point; no longer cup was possible before deletion.

## 2. Geometric two-block join

Take two copies A,B of this cusp. Put R=10(M+2T+1), let K=max absolute coordinate in original cusp, and X=100(1+K). Translate/shear B by (x,y)↦(X+x,R X+2R x+y). All coordinates integral. A internal slopes have absolute value <R/10, B internal slopes lie in (1.9R,2.1R). Every cross slope is in (R/2,3R/2): subtracting R from the slope gives [R(x_A+x_B)+y_B−y_A]/(X+x_B−x_A), whose absolute value is at most (2R K+2K)/(X−K)<R/2. Thus every mixed triple is strictly cup. No4cap persists and all mixed pair cap lengths equal1. Mixed pair cup rank U_ij is (maximum cup length from i in A)+1+(maximum cup length ending at j in B), since one can concatenate at any cross edge. Thus actual global u_j equals local u_j in A and T+1+local u_j in B; actual v equals local v except A's last point now has v=1 (because there is a later point and no mixed cap).

## 3. Original budget D=T+3

Set both apex fees to T; every other fee T−1 except the global last point fee T−2. Let E_i=u_i. Within a block, the local E sequence increases 0,1,...,T then is constant T. The pair inequality E_j≥E_i+H_ij−1−t_i holds: within the left arm it follows from E_j−E_i=j−i=H−1; across strictly-left to right, E_i+H−1−t_i=i+(T−i+1)−(T−1)=2≤T; for apex to right the upper requirement is T+(j−T)−T≤T; for right nonapex to later right, E_i+(j−i)−(T−1)≤T because j−i≤T−1. For second-block pairs a common T+1 shift in E does not change inequalities. The global final reduced fee affects no outgoing pair.

For a cross pair i∈A,j∈B, H−1=U. We need E_i+(maximum local cup from i)−t_i≤T. For strictly left i this equals i+(T−i)−(T−1)=1; for apex it equals T+T−T=T; for strictly right it is T+(2T−i)−(T−1)≤T. Thus E_j=T+1+u_Bj satisfies every cross inequality. Individual incoming u bounds hold exactly. The maximum E_i+v_i−t_i is T+3 (attained in B at final with E=2T+1,v=0,t=T−2), and nowhere above T+3: in B strictly-left E≤2T,v=2,t=T−1; apex E=2T+1,v=1,t=T; nonfinal strictly-right E=2T+1,v=1,t=T−1. A values smaller. Hence choosing D=T+3,F_i=D+t_i−E_i is legal. It is minimal by final u bound alone.

## 4. Both mergers fail at budget T+3

Delete B apex and lower A apex fee T→T−1. There remains a cup of length T in B ending at the global final point (all strictly-left plus final). There is also a cup of length T from A apex to A final; concatenate across blocks to obtain U from A apex to global final at least 2T+1. The retained A apex has incoming u≥T and reduced fee T−1. Since C≥1, the pair constraint forces final E≥T+(2T+1)−(T−1)=2T+2. Final fee T−2 therefore forces D≥T+4.

Reverse direction: delete A apex and lower B apex. A has a cup of length T without its apex; concatenate across blocks with B's length-T left arm ending at B apex. Its incoming u≥2T+1; its reduced fee is T−1 and its remaining right-arm cup length to global final is T. The pair constraint forces final E≥2T+1+T−(T−1)=2T+2, hence D≥T+4.

Both are exact minima T+4: deletion alone cannot increase minimum D, and decreasing one fee by one raises the canonical forward longest-path minimum D by at most one (each strictly increasing constraint path contains the changed fee at most once, including its terminal cost). Thus neither merger preserves budget T+3.

The independent verifier constructs all integral coordinates, checks GP/no4cap and each mixed triple, computes all ranks and tight canonical labels without relying on the derived formulas, and confirms both failure directions for T=3,...,20. Therefore the universal maximum-fee merge route is decisively false even at T3; the completed max3 finite-state proof does not rely on this route.
