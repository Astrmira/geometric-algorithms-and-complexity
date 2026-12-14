module

public import EpsNetsAnalysis.Transversals.Cross.Mesh

@[expose] public section

namespace EpsNets3D.Transversals.Ladder
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {x y z a t u v : ℝ}
  {l r i j k d : ℤ} {s : Bool} {m n D : ℕ}


def step (i : ℤ) : ℝ := (2:ℝ)^i

theorem positive (i : ℤ) : 0 < step i := by unfold step;positivity

theorem add (i j : ℤ) : step (i+j)=step i*step j := zpow_add₀ (by norm_num) _ _

theorem next (i : ℤ) : step (i+1)=step i*2 := by rw [add];norm_num [step]

theorem many (i : ℤ) (n : ℕ) : step (i+n)=step i*2^n := by rw [add];simp [step]

theorem moves (u : i ≤ j) : step i ≤ step j := zpow_le_zpow_right₀ (by norm_num) u

def offset (s : Bool) (i : ℤ) : ℝ :=
  if s then if i%2=0 then 1/3 else -1/3 else 0

def label (s : Bool) (i : ℤ) (x : ℝ) := ⌊x/step i-offset s i⌋

def edge (s : Bool) (i l : ℤ) := step i*((l:ℝ)+offset s i)

theorem cell :
    label s i x=l ↔ edge s i l ≤ x ∧ x < edge s i l+step i := by
  rw [label,Int.floor_eq_iff]
  unfold edge
  have p := positive i
  constructor
  · rintro ⟨u,v⟩
    rw [le_sub_iff_add_le,le_div_iff₀ p] at u
    rw [sub_lt_iff_lt_add,div_lt_iff₀ p] at v
    constructor <;> linarith only [u,v]
  rintro ⟨u,v⟩
  rw [le_sub_iff_add_le,le_div_iff₀ p,sub_lt_iff_lt_add,div_lt_iff₀ p]
  constructor <;> linarith only [u,v]

theorem at_edge (s : Bool) (i l : ℤ) : label s i (edge s i l)=l :=
  cell.mpr ⟨le_rfl,lt_add_of_pos_right _ (positive i)⟩

theorem low (s : Bool) (i : ℤ) (x : ℝ) : edge s i (label s i x) ≤ x :=
  (cell.mp rfl).1

theorem high (s : Bool) (i : ℤ) (x : ℝ) : x < edge s i (label s i x)+step i :=
  (cell.mp rfl).2

theorem increasing (s : Bool) (i : ℤ) : Monotone (label s i) :=
  fun _ _ h => Int.floor_mono (sub_le_sub_right (div_le_div_of_nonneg_right h (positive i).le) _)

theorem distance (h : label s i x=label s i y) : |x-y| < step i := by
  have u := cell.mp h
  rw [abs_lt]
  constructor <;> linarith only [u,low s i y,high s i y]

end
end EpsNets3D.Transversals.Ladder
