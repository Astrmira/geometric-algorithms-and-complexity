module

public import EpsNetsAnalysis.Transversals.Proof17.Ridge

@[expose] public section
namespace EpsNets3D.Transversals.Records.Fan
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {p q i j : A} {a : Score} {S : Finset A} {k : ℕ}

omit [DecidableEq A] in
theorem face_val (g : General v univ) (T : Parts A 3) :
    cells (signs v) (test (peak v T.val)) = -flag (facet v T.val) := by
  rw [peak_value g (listing T 0).property (by rw [size_part];decide),size_part]
  norm_num

/-- 逐对计算。每条凸包边出现在两个三角面中，其余点对没有贡献。 -/
theorem ridge (g : General v univ) (m : 4 ≤ Fintype.card A) (D : Parts A 2) :
    (∑ T : Parts A 3, flag (D.val ⊆ T.val) * flag (facet v T.val)) =
    2 * flag (facet v D.val) := by
  have z : cells (signs v) (twin v 1 D) = 0 :=
    (pencil g m (listing D 0).property (size_part D)).half_zero (fun j => flag (j+1=1))
  have h := congrArg (cells (signs v)) (top_pair g m D)
  rw [map_smul,z,map_add,map_smul,peak_value g (listing D 0).property
    (by rw [size_part];decide),size_part,map_sum] at h
  simp only [map_smul,face_val g,smul_eq_mul,mul_neg,Finset.sum_neg_distrib] at h
  norm_num at h
  linarith!

/-- 一般位置下凸包的面数，按无序三元组计数。 -/
theorem faces (g : General v univ) (m : 4 ≤ Fintype.card A) (e : points v univ = univ) :
    (∑ T : Parts A 3, flag (facet v T.val)) = 2*(Fintype.card A:ℝ)-4 := by
  obtain ⟨b⟩ := can_select v
  have z := euler v g m b 1 le_rfl (by omega)
  rw [ways_one,e,card_univ,cardTriangle] at z
  have t := triangles g m b (k:=1) le_rfl
  rw [map_sum] at t
  simp only [top_triple g m,face_val g,Finset.sum_neg_distrib] at t
  norm_num at z t
  linarith!

theorem edges (g : General v univ) (m : 4 ≤ Fintype.card A) (e : points v univ = univ) :
    (∑ D : Parts A 2, flag (facet v D.val)) = 3*(Fintype.card A:ℝ)-6 := by
  have r := sum_congr (s₁:=univ) rfl (fun D _ => ridge g m D)
  rw [sum_comm,← mul_sum] at r
  simp_rw [← sum_mul,parts_in,size_part] at r
  rw [← mul_sum,faces g m e] at r
  norm_num [Nat.choose] at r
  linarith!

theorem shadow (g : General v univ) (m : 4 ≤ Fintype.card A)
    (D : Parts A 2) (T : Parts A 3) (h : facet v T.val) (u : D.val ⊆ T.val) :
    facet v D.val := by
  by_contra n
  have b := single_le_sum (s:=univ) (f:=fun U : Parts A 3 =>
    flag (D.val ⊆ U.val) * flag (facet v U.val))
    (fun _ _ => mul_nonneg (flag_nn _) (flag_nn _)) (mem_univ T)
  rw [ridge g m] at b
  norm_num [flag,h,u,n] at b

end
end EpsNets3D.Transversals.Records.Fan
