module

public import EpsNetsAnalysis.Transversals.Energy.Average

@[expose] public section

namespace EpsNets3D.Transversals.Energy
noncomputable section
open scoped Classical
open Finset

open Nav Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {A B P : Finset H} {u v q x : H} {R r : ℝ}

variable [Fintype I] {p : I → H} {w : I → ℝ} {y : I → H}
variable {z : I → H × ℝ}

theorem Balance.term (h : Balance p w R) (i : I) (u : z i ∈ hull B)
    (e : coord p w r (z i).1 = pureVec i (r*R)) :
    r*(R-w i*‖p i‖^2) - w i*R ≤ prob p w R i * (z i).2 := by
  have g := congrFun e i
  simp only [coord,pureVec,↓reduceIte] at g
  have c : -2 * R * inner ℝ (p i) (z i).1 - R^2 ≤ ‖p i‖^2*(z i).2 := by
    have b := (abs_le.mp (abs_real_inner_le_norm (p i) (z i).1)).1
    nlinarith only [sq_nonneg (‖p i‖*‖(z i).1‖ - R),
      mul_le_mul_of_nonneg_left (quadratic u) (sq_nonneg ‖p i‖),
      mul_le_mul_of_nonneg_left b h.high.le]
  unfold prob
  rw [div_mul_eq_mul_div,le_div_iff₀ h.high]
  linarith only [mul_le_mul_of_nonneg_left c (h.pos i).le,
    congrArg (·*R) g]

theorem Balance.improve (h : Balance p w R) (g : 1 < r)
    (a : ∀ i j, j ≠ i → r*‖p j‖^2 < 2*inner ℝ (p j) (y i)) (b : ∀ i,y i ∈ B) :
    ∃ q ∈ hull B,q.1=0 ∧ R < q.2 := by
  choose z u e using h.realize g a b
  have j : ∀ i,0 ≤ prob p w R i := fun i =>
    div_nonneg (mul_nonneg (h.pos i).le (sq_nonneg _)) h.high.le
  refine ⟨_,(convex_convexHull ℝ (lift '' (B:Set H))).sum_mem
    (fun i _ => j i) h.normed (z:=z) (fun i _ => u i),h.zero_avg e,?_⟩
  rw [Prod.snd_sum]
  have t := sum_le_sum (s:=univ) fun i _ => h.term i (u i) (e i)
  apply lt_of_lt_of_le _ t
  rw [sum_sub_distrib,←mul_sum,sum_sub_distrib,h.energy,←sum_mul,h.total,one_mul,sum_const,
    card_univ,nsmul_eq_mul]
  have k : (3:ℝ) ≤ Fintype.card I := by exact_mod_cast h.dim
  nlinarith only [mul_le_mul_of_nonneg_right k (mul_pos (zero_lt_one.trans g) h.high).le,
    mul_lt_mul_of_pos_right g h.high]

end
end EpsNets3D.Transversals.Energy
