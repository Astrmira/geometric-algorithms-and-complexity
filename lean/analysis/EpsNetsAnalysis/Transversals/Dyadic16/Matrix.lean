module

public import EpsNetsAnalysis.Transversals.Dyadic16.Features

@[expose] public section

namespace EpsNets3D.Transversals.Dyadic16
noncomputable section
open scoped Classical
open Finset

open BinaryGrid Grid Nav Fusion16
variable {I J E : Type} {k h q i B x y : ℕ} {s : Bool}

open Embedding16

def height (h k : ℕ) := (4:ℝ)^(k+h)

variable {D : ℝ}

theorem low (h : ℕ) (p : 1 ≤ k) : 4 ≤ height h k :=
  le_self_pow₀ (by norm_num) (by omega)

theorem dimension (h : ℕ) (p : 1 ≤ k) : (Fintype.card (Axis h):ℝ) ≤ height h k := by
  simp [Axis,height]
  have e : (h:ℝ)+1 ≤ 4^h := by
    induction h with
    | zero => norm_num
    | succ h ih => rw [pow_succ,Nat.cast_succ];linarith [Nat.cast_nonneg (α:=ℝ) h]
  have t : (4:ℝ) ≤ 4^k := le_self_pow₀ (by norm_num) (by omega)
  rw [pow_add]
  nlinarith

theorem elem (h k : ℕ) : Embedding16.budget (height h k) 1 ((4:ℝ)^k) :=
  one_budget (by rw [abs_of_pos (by positivity)];exact pow_le_pow_right₀ (by norm_num : (1:ℝ)≤4) (by omega : k ≤ k+h))

theorem digits (h k x : ℕ) : Embedding16.budget (height h k) 1 (digit k x) :=
  one_budget (by rw [abs_of_nonneg (by unfold digit;positivity)];exact (digit_le k x).trans (pow_le_pow_right₀ (by norm_num : (1:ℝ)≤4) (by omega : k ≤ k+h)))

theorem amount (h i : ℕ) (p : 1 ≤ k) : Embedding16.budget (height h k) 4 (scale k i) := by
  have a := low h p
  have b : Embedding16.budget (height h k) 2 9 := by
    unfold Embedding16.budget
    rw [abs_of_pos (by norm_num)]
    nlinarith
  have l : Embedding16.budget (height h k) 1 ((4:ℝ)^(k-i)) :=
    one_budget (by rw [abs_of_pos (by positivity)];exact pow_le_pow_right₀ (by norm_num : (1:ℝ)≤4) (by omega : k-i ≤ k+h))
  exact b.mul (l.pow 2)

theorem coeff_size (h : ℕ) (p : 1 ≤ k) (r : Label) (j : Fin 4) :
    Embedding16.budget (height h k) 8 (coeff k r j) := by
  have a : 2 ≤ height h k := by linarith [low h p]
  have b : 1 ≤ height h k := by linarith
  have q (i x : ℕ) := ((two_budget a).mul (amount h i p)).mul (digits h k x)
  fin_cases j
  · exact (q _ _).mono b (by decide)
  · exact (amount h _ p).neg.mono b (by decide)
  · exact (q _ _).mono b (by decide)
  exact (amount h _ p).neg.mono b (by decide)

theorem offset_size (h : ℕ) (p : 1 ≤ k) (r : Label) :
    Embedding16.budget (height h k) 8 (offset k r) := by
  have a : 2 ≤ height h k := by linarith [low h p]
  have c : Embedding16.budget (height h k) 1 3 := one_budget (by rw [abs_of_pos (by norm_num)];linarith [low h p])
  have q (i x : ℕ) := (amount h i p).mul ((digits h k x).pow 2)
  exact (((c.mul ((elem h k).pow 2)).sub (q _ _) a).sub (q _ _) a)

theorem u_size (p : 1 ≤ k) (x : Rows h k) : small ((height h k)^8) 1 (u x) := by
  intro i
  apply one_budget
  rcases i with ⟨j,a⟩|b
  · change |if j=x.1 then coeff k x.2.val a else 0| ≤ _
    split
    · exact coeff_size h p _ _
    exact zero_budget (by linarith [low h p]) 8
  exact offset_size h p _

theorem v_size (p : 1 ≤ k) (x : Choices h k) : small ((height h k)^8) 1 (v x) := by
  have a : 1 ≤ height h k := by linarith [low h p]
  intro i
  apply one_budget
  rcases i with ⟨j,b⟩|l
  · change |feat k (x j).val b| ≤ _
    fin_cases b
    · exact (digits h k _).mono a (by decide)
    · exact ((digits h k _).pow 2).mono a (by decide)
    · exact (digits h k _).mono a (by decide)
    exact ((digits h k _).pow 2).mono a (by decide)
  exact (unit_budget _).mono a (by decide)

def matrix (h : ℕ) (p : 1 ≤ k) :
    Transfer16.Matrix (board h k) (Axis h) ((height h k)^8) where
  first := u
  last := fun y => v y.val
  fi := u_inj
  li := v_inj.comp Subtype.val_injective
  fz := iu
  lz := fun y => iv y.val
  bound := (low h p).trans (le_self_pow₀ (by linarith [low h p]) (by decide))
  width := (dimension h p).trans (le_self_pow₀ (by linarith [low h p]) (by decide))
  fh := u_size p
  lh := fun y => v_size p y.val
  yes := fun x y e => by rw [eval];exact (score_sign _ _).1 e
  no := fun x y e => by rw [eval];exact (score_sign _ _).2 e
  whole := ⟨((4:ℤ)^(k+h))^8,by simp [height]⟩

end
end EpsNets3D.Transversals.Dyadic16
