module

public import EpsNetsAnalysis.Transversals.TimeGrid.Steep

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}

variable {A Y Z : Finset I} {f : I → ℕ} {R : I → ℕ → ℕ → ℝ}
  {w h z e : ℝ} {x y : I}


structure Schedule (D n k m T : ℕ) (M K W δ : ℝ) : Prop where
  cap : 1 ≤ M
  base : 0 ≤ K
  slack : K ≤ W
  fan : (n:ℝ)=M^3
  tol : δ=1/M^2
  depth : 8*M^11 ≤ k
  positive : 0 < T
  size : W ≤ T
  total : m*(n^k*T)=D

theorem Schedule.branches (h : Schedule D n k m T M K W δ) : 0 < n := by
  have p : 0 < M := by linarith [h.cap]
  exact Nat.cast_pos.mp (h.fan.symm ▸ (by positivity : 0 < M^3) : (0:ℝ) < n)

theorem Schedule.layers (h : Schedule D n k m T M K W δ) : 0 < k := by
  have p : 0 < M := by linarith [h.cap]
  exact Nat.cast_pos.mp (lt_of_lt_of_le (by positivity) h.depth)

theorem Schedule.step (h : Schedule D n k m T M K W δ) (e : T ≤ B) :
    Step n B M K W δ ∧ M ≤ ((n*B:ℕ):ℝ) ∧ W ≤ ((n*B:ℕ):ℝ) := by
  have p := h.positive.trans_le e
  have v : 0 < M := by linarith [h.cap]
  have b : (1:ℝ) ≤ B := by exact_mod_cast p
  have l : W ≤ B := h.size.trans (Nat.cast_le.mpr e)
  have y : (B:ℝ) ≤ M*B := le_mul_of_one_le_left (Nat.cast_nonneg _) h.cap
  have z : M ≤ M^3 := le_self_pow₀ h.cap (by decide)
  have g : M^3 ≤ M^3*B := le_mul_of_one_le_right (by positivity) b
  have q : (B:ℝ) ≤ M^3*B := y.trans (mul_le_mul_of_nonneg_right z (Nat.cast_nonneg _))
  refine ⟨⟨h.branches,p,h.cap,h.base,by rw [h.tol];positivity,h.slack,?_⟩,?_,?_⟩
  · have c : loss n B M K δ = 3*M*B+2*K := by
      rw [loss,h.fan,h.tol]
      field_simp
      ring
    rw [c,Nat.cast_mul,h.fan]
    have u : 4*(3*M*B+2*K)+6*W ≤ 32*M*B := by linarith [h.slack]
    exact (mul_le_mul_of_nonneg_right u (sq_nonneg M)).trans_eq (by ring)
  · rw [Nat.cast_mul,h.fan];exact z.trans g
  rw [Nat.cast_mul,h.fan]
  exact l.trans q

theorem Schedule.sum (h : Schedule D n k m T M K W δ) (N : ℕ) :
    2*(M+1)^2*N*D ≤ (k:ℝ)*((N:ℝ)*D/M^9) := by
  have p : 0 < M := by linarith [h.cap]
  have z := mul_le_mul_of_nonneg_right h.depth
    (by positivity : 0 ≤ (N:ℝ)*D/M^9)
  apply le_trans _ z
  have v : 2*(M+1)^2 ≤ 8*M^2 := by nlinarith [h.cap]
  apply (mul_le_mul_of_nonneg_right (mul_le_mul_of_nonneg_right v (Nat.cast_nonneg N))
    (Nat.cast_nonneg D)).trans_eq
  field_simp

theorem Schedule.normalize (h : Schedule D n k m T M K W δ) {r y : ℝ}
    (c : r*((B:ℝ)*δ^2) ≤ y/M^9) :
    r*((n*B:ℕ):ℝ)*M^2 ≤ y := by
  have p : 0 < M := by linarith [h.cap]
  rw [Nat.cast_mul,h.fan]
  apply le_trans _ ((le_div_iff₀ (by positivity : 0 < M^9)).mp c)
  rw [h.tol]
  exact le_of_eq (by field_simp)

end
end EpsNets3D.Transversals.TimeGrid
