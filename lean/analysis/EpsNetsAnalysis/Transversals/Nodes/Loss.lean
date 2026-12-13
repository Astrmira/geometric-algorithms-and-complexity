module

public import EpsNetsAnalysis.Transversals.Nodes.Tail
public import EpsNetsAnalysis.Transversals.Nodes.Rounding

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

theorem pair_loss (v : 0 < m) (e : 0 < a) (q : 2 ≤ a*m)
    (u : m ≤ i) (w : m ≤ j) (g : i ≠ j) (l : ℕ) :
    0 < |(sequence l a i:ℝ)-sequence l a j| ∧
    |((sequence l a i:ℝ)-l)/((sequence l a i:ℝ)-sequence l a j)| ≤
      quadFactor j i * drift m (delta i j) := by
  obtain ⟨c,h⟩ := drift_ineq (delta_pos g) v (separation e q u w g)
  have f := floor_loss e i j l
  have d : 0 < |(sequence l a i:ℝ)-sequence l a j| := by linarith
  have r : 0 < |(i:ℝ)^2-(j:ℝ)^2| := pos_of_mul_pos_right (by linarith : 0 <
    a*|(i:ℝ)^2-(j:ℝ)^2|) e.le
  have b : |(sequence l a i:ℝ)-l| ≤ a*(i:ℝ)^2 := by
    rw [sequence,Nat.cast_add,add_sub_cancel_left,abs_of_nonneg (by positivity)]
    exact Nat.floor_le (by positivity)
  refine ⟨d,?_⟩
  rw [abs_div,div_le_iff₀ d]
  have k := h.trans (mul_le_mul_of_nonneg_right f
    (zero_le_one.trans (drift_one m (delta_pos g))))
  rw [quadFactor]
  apply b.trans
  rw [div_mul_eq_mul_div,div_mul_eq_mul_div,le_div_iff₀ r]
  linarith only [mul_le_mul_of_nonneg_left k (sq_nonneg (i:ℝ))]

theorem distinct (v : 0 < m) (e : 0 < a) (q : 2 ≤ a*m) (l b : ℕ) :
    Set.InjOn (sequence l a) (Icc m b) := by
  intro i u j w k
  by_contra t
  have g := (pair_loss v e q (mem_Icc.mp u).1 (mem_Icc.mp w).1 t l).1
  rw [k,sub_self,abs_zero] at g
  exact g.false

theorem coeff_bound (v : 0 < m) (e : 0 < a) (q : 2 ≤ a*m) (y : j ∈ Icc m b) (l : ℕ) :
    |coeff (Icc m b) (sequence l a) l j| ≤
      2*(3*j/(m:ℝ))^(2*m)*((m:ℝ)+1)^2 := by
  rw [coeff,abs_prod]
  have l' : (Icc m b).erase j ⊆ (Icc 1 b).erase j := by
    intro i t
    simp only [mem_erase,mem_Icc] at *;omega
  refine (prod_le_prod₀ (fun _ _ => abs_nonneg _) (fun i t =>
    (pair_loss v e q (mem_Icc.mp (mem_erase.mp t).2).1
      (mem_Icc.mp y).1 (mem_erase.mp t).1 l).2)).trans ?_
  rw [prod_mul_distrib]
  exact mul_le_mul (truncate_quad v y) (drift_total m b j (mem_Icc.mp y).2 l')
    (prod_nonneg fun i t => zero_le_one.trans (drift_one _ (delta_pos (mem_erase.mp t).1)))
    (by positivity)

end
end EpsNets3D.Transversals.Rank
