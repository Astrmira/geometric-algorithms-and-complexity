module

public import EpsNetsAnalysis.Transversals.Remaining.LayerRanks
public import EpsNetsAnalysis.Transversals.Remaining.LayerOpp

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

theorem triangle_total (m : ℕ) :
    (∑ i ∈ range m, ((i:ℝ)+1)) = (m:ℝ)*(m+1)/2 := by
  induction m with
  | zero => simp
  | succ n h => rw [sum_range_succ,h];push_cast;ring

theorem zig_total (h : r+1 ≤ m) :
    (∑ i ∈ range m, zig r i) = ((r:ℝ)+1)*(r+2)/2 := by
  have e : (∑ i ∈ range (r+1), zig r i) = ∑ i ∈ range m, zig r i := by
    refine sum_subset (range_mono h) fun i _ b => ?_
    have u := not_lt.mp (mt mem_range.mpr b)
    simp [zig,Nat.sub_eq_zero_of_le u]
  rw [← e,← sum_range_reflect (zig r) (r+1)]
  refine Eq.trans (b:=∑ i ∈ range (r+1), ((i:ℝ)+1)) ?_ ?_
  · refine sum_congr rfl fun i t => ?_
    have u := mem_range.mp t
    rw [zig,show r+1-(r+1-1-i) = i+1 by omega]
    simp
  rw [triangle_total];push_cast;ring

theorem bend_total (h : r+1 ≤ m) :
    (∑ i ∈ range m, bend m r i) = ((r:ℝ)+1)*(r+2) := by
  unfold bend
  rw [sum_add_distrib,sum_range_reflect,zig_total h]
  ring

variable {a : Score}

theorem Ordered.middle (o : Ordered v a) (b : Selector v) (T : Parts A 3) (r : ℕ) :
    (∑ p, if p ∈ T.val then onLayer b T r * energy (T.val ∩ topAt v p a).card else 0) =
      onLayer b T r / 2 := by
  rw [← sum_filter,show univ.filter (fun i => i ∈ T.val) = T.val by ext;simp,← mul_sum]
  have eq (p) : T.val ∩ topAt v p a = ahead v T.val a p := by
    ext;simp [ahead,topAt]
  simp_rw [eq]
  rw [o.ranks,size_part]
  norm_num [Finset.sum_range_succ,energy]
  ring

theorem Ordered.identity (o : Ordered v a) (g : General v univ) (b : Selector v)
    (h : r+1 ≤ Fintype.card A) :
    ∑ p, tally b r p (topAt v p a) =
      ((r:ℝ)+1)*(r+2)+facets b id r/2 := by
  unfold tally
  rw [sum_add_distrib]
  conv_lhs => rhs; rw [sum_comm]
  have d := o.ranks univ (bend (Fintype.card A) r)
  rw [card_univ,bend_total h] at d
  change (∑ p, bend (Fintype.card A) r (topAt v p a).card) = _ at d
  rw [d,facets,sum_div]
  exact congrArg (_ + ·) (sum_congr rfl fun T _ => by rw [o.middle,layer_count g])

end
end EpsNets3D.Transversals.Records
