# Improved actual seven-point ball-trace lower bound on two parallel planes

A new explicit period-six scalar score table, combined with the earlier alternating W=4 table, proves

  **b7 ≥ (41/24)n²−O(n)**

for actual ordinary exact-seven ball traces on two fixed distinct parallel planes. This improves the preceding 5/3 lower coefficient. We also have a close certified upper for the independent scalar tensor when its first table has the W=4 limiting profile, but not an unrestricted scalar k=7 or two-plane geometric upper of the same value.

Use scalar scores f_i(x)=(x−i)^2+w_i. Table A uses period-two weights (0,4), with previously proved infinite rank profile (1/2,1/2,1,2,1,1) at ranks 1..6. Table B uses the period-six weights

  (0,407,16,329,541,353)/100.

The exact crossing computation is as in the earlier quinary theorem. For gap d between i and i+d, the difference of label i+h at the crossing is h(h−d)+w_{i+h}−(1−h/d)w_i−(h/d)w_{i+d}. If d−1>W (oscillation W of the weights), the rank is exactly d (every interior label strictly below, every exterior strictly above). Exterior offset distance s>W/d gives strict positive difference. For B, W=5.41; hence gaps d≥7 do not affect ranks≤6, and for smaller gaps all needed comparisons are within a fixed offset window. Multiplying by 100d gives exact integers. The rank table as a function of starting residue p=0..5 and gap d=1..6 is

  d1: 3 3 3 3 3 3
  d2: 1 3 4 3 4 3
  d3: 2 3 2 2 3 2
  d4: 4 4 1 4 4 4
  d5: 5 5 5 5 5 5
  d6: 6 6 6 6 6 6

Every crossing has exactly two tied labels, as checked by the exact complete finite offset comparison and strict larger-gap bounds. Thus the normalized per-label infinite crossing vector is (2,4,11,7,6,6)/6.

Finite intervals i=0..N−1 retain all but O(1) of the relevant crossings of each residue/gap; distinct rank sets cannot disappear and reappear on the real line. Choose rational witnesses in [0,N−1] with fixed positive score-gap margin. The earlier exact two-plane tensor works on these simultaneous independent rankings through rank six: first group P_i=(i,H+w_i^A/(2H),0), second Q_i=(H+w_i^B/(2H),i,1), large H linear in N with fixed constants. At projected center (x,y) the single-coordinate affine comparisons retain their strict orders; independent projected squared disk thresholds u,v realize the genuine sphere with center z=(1+v−u)/2, squared radius u+z². This is the same already validated physical map, with all quantities rational and at every selected pair of rank witnesses the ordinary exact-seven trace literal.

The leading convolution is

  (1/2)*1+(1/2)*1+1*(7/6)+2*(11/6)+1*(2/3)+1*(1/3)=41/6.

Equal group size N gives n=2N and therefore the claimed lower coefficient 41/24, with O(N) loss. Odd total sizes follow by padding a faraway label; any fixed distinct parallel planes follow by similarity.

## Close method-only complementary upper

The new general marked-path profile relaxation, with its independently verified rational longest-path dual, has exact linear support value 48/7 in the reversed W=4 profile direction (1,1,2,1,1/2,1/2) at K=6. Consequently any independent scalar tensor with the first group's limiting normalized profile exactly (1/2,1/2,1,2,1,1) and any other scalar affine rank table has leading mixed-seven coefficient in ml at most 48/7. Our physical product with that first group attains 41/6. In balanced n² units the bracket for this fixed-first-table method is [41/24,12/7], a gap of 1/168. The relaxation optimizer has profile (2/7,4/7,13/7,9/7,1,1), not presently physically realized; no equality or method-global optimum is claimed.

## Exact controls

Five new actual double-parallel-plane rational stocks with N=12,24,36,48,60 per group have the above period-six table against W=4. The replay explicitly checks the entire finite rank-crossing witness inventory through rank six, the infinite rank formula with actual period residues, the independently combined actual projected distance comparisons, and every literal sphere power for each true mixed-seven trace. For n=120 the replay gives 22,540 distinct true seven-trace witnesses; it does not count unknown extra traces.

This is independent of the external packing hypothesis (P), and is only the improved actual lower and the stated complementary method bound.

Exact aggregate:
{
  "stocks": 5,
  "n": 360,
  "witnessed": 48000,
  "physicalChecks": 4772640,
  "rankChecks": 94140,
  "rankWitnessChecks": 439560
}
