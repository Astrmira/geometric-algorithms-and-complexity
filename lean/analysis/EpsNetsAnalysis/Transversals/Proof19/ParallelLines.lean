module

public import EpsNetsAnalysis.Transversals.Proof19.TernarySpace

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Affine
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Guard
variable {m d : ℕ} {p : ℝ}

theorem weight (h : 0 < m) (w : Site m → ℝ) :
    (∑ i : Site m, load through w (axial h i)) = 3 * ∑ i, w i := by
  have same (i : Site m) : load through w (axial h i) =
      w i + w (i+dir m) + w (i+(dir m+dir m)) := by
    have a := diff h i
    obtain ⟨b,c⟩ := line_points a (z:=i+(dir m+dir m)) (by abel)
    change (∑ u ∈ req through (axial h i), w u) = _
    rw [row]
    simp [axial,a,b,c,add_assoc]
  simp_rw [same,sum_add_distrib]
  rw [show (∑ i, w (i+dir m)) = ∑ i, w i from Equiv.sum_comp (Equiv.addRight (dir m)) w,
      show (∑ i, w (i+(dir m+dir m))) = ∑ i, w i from Equiv.sum_comp (Equiv.addRight (dir m+dir m)) w]
  ring

theorem estimate (h : 0 < m) (w : Site m → ℝ) (v : Line m → ℝ)
    (a : ∀ j, 0 ≤ v j) (b : ∀ j, 1 ≤ load through w j + v j) :
    (Fintype.card (Site m):ℝ)/3 ≤ ∑ i, w i + ∑ j, v j := by
  have z := sum_le_sum (s:=univ) (fun i _ => b (axial h i))
  rw [sum_add_distrib,weight h,sum_const,card_univ,nsmul_eq_mul,mul_one] at z
  have upper : (∑ i, v (axial h i)) ≤ 3*∑ j, v j := by
    have eq (i : Site m) : v (axial h i) = ∑ j, if j= axial h i then v j else 0 := by simp
    conv_lhs => enter [2,i];rw [eq i]
    rw [sum_comm,mul_sum]
    apply sum_le_sum
    intro j _
    rw [←sum_filter,sum_const,nsmul_eq_mul]
    have l : univ.filter (fun i => j = axial h i) ⊆ j.val := by
      intro i u
      rw [(mem_filter.mp u).2]
      exact on_axis h i
    exact mul_le_mul_of_nonneg_right (by exact_mod_cast (card_le_card l).trans_eq (length j)) (a j)
  linarith

theorem local_le {I J : Type} [Fintype I] {R : I → J → Prop} {E : Exp I} {c : Bool}
    (s : Relax R 1 c E) (j : J) : 1 ≤ load R (fun i => E (bit i)) j := by
  have h := (constant_test _).mp (s.cover j)
  rw [demand,map_sub,s.unit,line,map_sum,sub_nonneg] at h
  exact h

theorem pos {I : Type} {E : Exp I} (s : State E 1) (i : I) : 0 ≤ E (bit i) :=
  (constant_test _).mp (s.bounds i).1

end
end EpsNets3D.Transversals.Hard.Affine
