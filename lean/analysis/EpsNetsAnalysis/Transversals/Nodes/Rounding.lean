module

public import EpsNetsAnalysis.Transversals.Nodes.Drift

@[expose] public section

namespace EpsNets3D.Transversals.Rank
noncomputable section
open scoped Classical
open Finset

variable {n m k l b j i t d : ℕ} {A : Finset ℕ} {a r : ℝ} {s : ℕ → ℕ}

def sequence (l : ℕ) (a : ℝ) (i : ℕ) := l+⌊a*(i:ℝ)^2⌋₊

theorem delta_pos (g : i ≠ j) : 1 ≤ delta i j := by unfold delta;omega

theorem factor_dist (i j : ℕ) :
    |(i:ℝ)^2-(j:ℝ)^2| = (delta i j:ℝ) * (i+(j:ℝ)) := by
  rw [sq_sub_sq,abs_mul,abs_of_nonneg (by positivity : (0:ℝ) ≤ i+j),mul_comm]
  congr 1
  rcases lt_trichotomy i j with e|e|e
  · rw [delta_left e,Nat.cast_sub e.le,abs_sub_comm,
      abs_of_nonneg (sub_nonneg.mpr (by exact_mod_cast e.le))]
  · subst i;simp [delta]
  rw [delta_right e,Nat.cast_sub e.le,abs_of_nonneg (sub_nonneg.mpr (by exact_mod_cast e.le))]

theorem separation (_e : 0 < a) (q : 2 ≤ a*m) (v : m ≤ i) (w : m ≤ j) (g : i ≠ j) :
    ((delta i j:ℝ)+1)*(delta i j+(m:ℝ)) ≤ a*|(i:ℝ)^2-(j:ℝ)^2| * m := by
  have l : (1:ℝ) ≤ delta i j := by exact_mod_cast delta_pos g
  have h : (delta i j:ℝ)+m ≤ (i:ℝ)+j := by
    exact_mod_cast (show delta i j+m ≤ i+j by unfold delta;omega)
  rw [factor_dist,show a*((delta i j:ℝ)*(i+j:ℝ))*m =
    (a*m*delta i j)*(i+j:ℝ) by ring]
  exact mul_le_mul (by nlinarith) h (by positivity) (by positivity)

theorem drift_ineq (z : 1 ≤ i) (p : 0 < m)
    (y : ((i:ℝ)+1)*(i+(m:ℝ)) ≤ r*m) :
    1 < r ∧ r ≤ (r-1)*drift m i := by
  have u : 0 < (i:ℝ) := Nat.cast_pos.mpr z
  have l : 0 < (m:ℝ) := by exact_mod_cast p
  constructor
  · nlinarith
  rw [drift,←mul_div_assoc,le_div_iff₀ (by positivity)]
  linarith

theorem floor_loss (e : 0 < a) (i j l : ℕ) :
    a*|(i:ℝ)^2-(j:ℝ)^2| - 1 ≤ |(sequence l a i:ℝ)-sequence l a j| := by
  rw [show a*|(i:ℝ)^2-(j:ℝ)^2|=|a*((i:ℝ)^2-(j:ℝ)^2)| by rw [abs_mul,abs_of_pos e],
    sequence,sequence,Nat.cast_add,Nat.cast_add]
  rw [sub_le_iff_le_add]
  have g := Nat.floor_le (by positivity : 0 ≤ a*(i:ℝ)^2)
  have h := Nat.floor_le (by positivity : 0 ≤ a*(j:ℝ)^2)
  have f := Nat.lt_floor_add_one (a*(i:ℝ)^2)
  have d := Nat.lt_floor_add_one (a*(j:ℝ)^2)
  exact abs_le.mpr (by
    have t := le_abs_self ((l:ℝ)+⌊a*(i:ℝ)^2⌋₊-((l:ℝ)+⌊a*(j:ℝ)^2⌋₊))
    have u := neg_le_abs ((l:ℝ)+⌊a*(i:ℝ)^2⌋₊-((l:ℝ)+⌊a*(j:ℝ)^2⌋₊))
    constructor <;> linarith)

end
end EpsNets3D.Transversals.Rank
