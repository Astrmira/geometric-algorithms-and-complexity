module

public import EpsNetsAnalysis.Transversals.Ladder.Nested

@[expose] public section

namespace EpsNets3D.Transversals.Ladder
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {x y z a t u v : ℝ}
  {l r i j k d : ℤ} {s : Bool} {m n D : ℕ}

variable {F U : ℕ → ℤ} {g Y : I → ℝ} {σ τ : Bool}


def row (s : Bool) (F : ℕ → ℤ) (Y : I → ℝ) (n : ℕ) (x : I) := label s (F n) (Y x)

def col (s : Bool) (g : I → ℝ) (n : ℕ) (x : I) := label s (n+5) (g x)

def thin (s : Bool) (g : I → ℝ) (n : ℕ) (x : I) := label s (n-3) (g x)

theorem grid (X : Finset I) (Y g : I → ℝ) (σ τ : Bool) (h : Antitone F) :
    Cross.Grid X (row σ F Y) (col τ g) := by
  refine ⟨fun _ _ b _ _ e => nested (h b) e,
    fun i j b x y e => nested (show (i:ℤ)+5 ≤ j+5 by omega) e,?_⟩
  intro i j u x _
  have a := lines X g τ (i+5) x (n:=j-i) (j:=(j:ℤ)+5) (by omega)
  have b : (2:ℝ)^(j-i) ≤ exp ((j:ℝ)-i) := by
    rw [←exp_log (show 0 < (2:ℝ)^(j-i) by positivity),exp_le_exp,log_pow,Nat.cast_sub u]
    exact mul_le_of_le_one_right (sub_nonneg.mpr (Nat.cast_le.mpr u))
      (by linarith [log_le_sub_one_of_pos (by norm_num : (0:ℝ)<2)])
  apply le_trans _ b
  have y : (((Cross.part X (col τ g j) x).image (col τ g i)).card:ℝ) ≤ (2:ℝ)^(j-i) := by
    exact_mod_cast a
  convert y using 1
  congr 3
  exact Subsingleton.elim _ _

theorem mesh (X : Finset I) (Y g : I → ℝ) (σ τ : Bool)
    (h : Antitone F) (u : ∀ i,U i ≤ F i) :
    Cross.Mesh X (row σ F Y) (col τ g) (row σ U Y) (thin τ g) := by
  refine ⟨grid X Y g σ τ h,fun i _ _ e => nested (u i) e,
    fun i _ _ e => nested (show (i:ℤ)-3 ≤ i+5 by omega) e,?_⟩
  intro i x _
  have a := lines X g τ ((i:ℤ)-3) x (n:=8) (j:=(i:ℤ)+5) (by omega)
  convert a using 1
  congr 2
  exact Subsingleton.elim _ _

end
end EpsNets3D.Transversals.Ladder
