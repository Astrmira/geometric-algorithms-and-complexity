module

public import EpsNetsAnalysis.Transversals.TimeGrid.Batch
public import EpsNetsAnalysis.Transversals.TimeGrid.Budget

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

open Raffle Prob Shallow
variable [Fintype I] [DecidableEq I] {d : ℕ} {P : I → Test d}
  {S : J → Finset I} {U : Finset J} {C q : ℝ}


variable {H : ℕ → Finset J} {levels : ℕ → ℝ} {E : ℕ → Finset I}

omit [Fintype I] in
theorem Split.bill (l : Split X R D L M K W levels E)
    (a : L ≤ D) (u : 0 < q) (c : 0 ≤ C) (p : 0 < M) (d : ℕ) :
    M*(∑ i ∈ range L,q*(522*D*(C*X.card)/M+800*d*D*(E i).card)) ≤
      q*(522*C+212800*d)*X.card*D^2 := by
  rw [←mul_sum,sum_add_distrib,sum_const,card_range,nsmul_eq_mul,←mul_sum]
  have y := mul_le_mul_of_nonneg_left (Nat.cast_le.mpr a : (L:ℝ) ≤ D)
    (show 0 ≤ 522*(D:ℝ)*(C*X.card) by positivity)
  have z := mul_le_mul_of_nonneg_left l.2.1
    (show 0 ≤ 800*(d:ℝ)*D by positivity)
  rw [mul_left_comm M q, mul_assoc q _ (X.card:ℝ), mul_assoc q]
  apply mul_le_mul_of_nonneg_left _ u.le
  rw [mul_add,←mul_assoc,mul_comm M, mul_assoc, mul_div_cancel₀ _ p.ne']
  linarith only [y,z]

/-- 在一个固定输入上合并所有频带的例外点网与短窗网。 -/
theorem integral (sch : Schedule D n k m T M K W δ) (w : W ≤ D)
    (g : Spaced levels L) (y : ∀ i ∈ range L,levels i ≤ D)
    (u : ∀ x ∈ X,Surface (R x) K) (a : L ≤ D)
    (d₀ : 1 ≤ (D:ℝ)) (b : log X.card ≤ D) (c : 0 ≤ C) (q₀ : 0 < q)
    (e : 0 ≤ h) (f : M*h ≤ W) (dim : 4 ≤ d)
    (s : ∀ i ∈ range L,∀ j ∈ H i,Strict P (S j))
    (v : ∀ i ∈ range L,Batch X R S (H i) D K W (levels i) (C*X.card) h (2^i/q)) :
    Budget S H L M (q*(522*C+212800*d)*X.card*D^2) := by
  have p : 0 < M := by linarith [sch.cap]
  obtain ⟨E,l⟩ := time sch w g y u
  exact ⟨_,l.bill a q₀ c p d,fun i j =>
    increase (l.one j dim d₀ b p e f (v _ j) (by positivity) (s _ j)) q₀⟩

end
end EpsNets3D.Transversals.TimeGrid
