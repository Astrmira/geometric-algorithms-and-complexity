module

public import Mathlib.Analysis.Complex.ExponentialBounds

public import EpsNetsAnalysis.Transversals.TimeGrid.Exception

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


def Spaced (z : ℕ → ℝ) (L : ℕ) :=
  ∀ i ∈ range L,∀ j ∈ range L,i ≤ j → (j:ℝ)-i ≤ 2*(z i-z j)

variable {levels : ℕ → ℝ}

theorem natural_levels (v : ℝ) (L : ℕ) :
    Spaced (fun i => v-i*log 2) L := by
  intro i _ j _ l
  have t := mul_le_mul_of_nonneg_left (show 1 ≤ 2*log 2 by linarith [log_two_gt_d9])
    (sub_nonneg.mpr (Nat.cast_le.mpr l : (i:ℝ) ≤ j))
  linarith

theorem Spaced.count (g : Spaced levels L) {Y : Finset ℕ} (u : Y ⊆ range L)
    (b : 0 ≤ w) (v : ∀ i ∈ Y,|z-levels i| ≤ w) :
    (Y.card:ℝ) ≤ 4*w+1 := by
  rcases Y.eq_empty_or_nonempty with q|q
  · rw [q,card_empty,Nat.cast_zero];positivity
  let x := Y.min' q
  let y := Y.max' q
  have l : x ∈ Y := Y.min'_mem q
  have r : y ∈ Y := Y.max'_mem q
  have t : x ≤ y := Y.min'_le y r
  have f : Y ⊆ Icc x y := fun j m => mem_Icc.mpr ⟨Y.min'_le _ m,Y.le_max' _ m⟩
  have c : (Y.card:ℝ) ≤ (y:ℝ)+1-x := by
    have k := card_le_card f
    rw [Nat.card_Icc] at k
    have p := Nat.cast_le (α:=ℝ) |>.mpr k
    rw [Nat.cast_sub (show x ≤ y+1 by omega)] at p
    simpa using p
  linarith only [c,g x (u l) y (u r) t,abs_le.mp (v x l),abs_le.mp (v y r)]

theorem Step.exception_cost (c : Step n B M K W δ) (g : Spaced levels L) (q : M ≤ ((n*B:ℕ):ℝ))
    (a : ℕ) (F : ℕ → ℕ → ℝ) :
    (( (range L).filter fun i => exceptional n B a M K δ (levels i) F).card:ℝ) ≤
      133*width n B M + (if ¬Stable n B a M K δ F then 133*M*((n*B:ℕ):ℝ) else 0) := by
  have p : 0 < M := by linarith [c.cap]
  have e : 1 ≤ width n B M := (one_le_div p).mpr q
  let Y := (range L).filter fun i => exceptional n B a M K δ (levels i) F
  have m : Y ⊆ range L := filter_subset ..
  split
  · have t : ∀ i ∈ Y,|slow M F a a-levels i| ≤ 33*M*((n*B:ℕ):ℝ) := by
      intro i y
      rcases (mem_filter.mp y).2 with l|l
      · have b : width n B M ≤ M*((n*B:ℕ):ℝ) := by
          rw [width,div_le_iff₀ p,mul_right_comm,←sq]
          exact le_mul_of_one_le_left (Nat.cast_nonneg _) (one_le_pow₀ c.cap)
        linarith only [l,b]
      exact l.2
    linarith only [e,g.count m (by positivity) t,show (0:ℝ) ≤ M*((n*B:ℕ):ℝ) by positivity]
  rename_i h
  have t : ∀ i ∈ Y,|slow M F a a-levels i| ≤ 33*width n B M :=
    fun i y => (mem_filter.mp y).2.resolve_right (fun d => h d.1)
  linarith only [e,g.count m (by linarith) t]

end
end EpsNets3D.Transversals.TimeGrid
