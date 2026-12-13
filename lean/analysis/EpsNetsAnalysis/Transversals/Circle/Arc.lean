module

public import EpsNetsAnalysis.Transversals.Navigation.Cost
public import EpsNetsAnalysis.Transversals.Navigation.Packing

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

def Fits (a b : ℝ) := a < b+6 ∧ b < a+6
def Chart (p : I → ℝ) := ∀ i j, Fits (p i) (p j)

/-- 从 a 沿正向走到 b。周长归一化为 6，端点相同时记作 0。 -/
def arc (a b : ℝ) := if a ≤ b then b-a else b-a+6

def Near (a b : ℝ) := arc a b < 1 ∨ arc a b > 5
def ringCover (p : I → ℝ) (i j : I) := Near (p i) (p j)

theorem Fits.flip (h : Fits a b) : Fits b a := ⟨h.2,h.1⟩

@[simp] theorem arc_self (a : ℝ) : arc a a = 0 := by simp [arc]
@[simp] theorem self (a : ℝ) : Near a a := Or.inl (by simp)

theorem all (p : I → ℝ) : Solvable (ringCover p) := fun i => ⟨i,self _⟩

theorem short (a : ℝ) (b : ℝ) : Fits a b → arc a b < 6 ∧ 0 ≤ arc a b := by
  rintro ⟨v,w⟩
  unfold arc
  split <;> constructor <;> linarith

theorem Fits.lt (v : Fits a b) : arc a b < 6 := (short a b v).1

theorem Fits.le (v : Fits a b) : 0 ≤ arc a b := (short a b v).2

theorem opposite (a b : ℝ) : arc a b + arc b a = 6 ∨ a=b := by
  by_cases h : a=b
  · exact Or.inr h
  left
  unfold arc
  split <;> split <;> first | ring1 | exfalso; exact h (by linarith)

theorem Near.flip (h : Near a b) : Near b a := by
  rcases opposite a b with u|rfl
  · unfold Near at *
    rcases h with h|h
    · right;linarith
    left;linarith
  exact self _

theorem arc_diff (_v : Fits a b) (_w : Fits a c) (o : Fits b c) :
    arc b c = if arc a b ≤ arc a c then arc a c - arc a b else arc a c - arc a b + 6 := by
  unfold Fits at o
  by_cases h : a ≤ b <;> by_cases e : a ≤ c <;> by_cases l : b ≤ c <;>
    simp only [arc,h,e,l,↓reduceIte] <;> split <;> linarith

theorem arc_add (v : Fits a b) (w : Fits a c) (o : Fits b c) (e : arc a b + arc b c < 6) :
    arc a c = arc a b + arc b c := by
  rw [arc_diff v w o] at *
  split at e <;> split <;> linarith [w.le]

theorem arc_count (v : Fits a b) (w : Fits a c) (o : Fits b c) :
    6*(if arc a c < arc a b then (1:ℝ) else 0) = arc a b + arc b c - arc a c := by
  rw [arc_diff v w o]
  split <;> split <;> linarith

theorem near_diff (v : Fits a b) (w : Fits a c) (o : Fits b c)
    (h : arc a b < arc a c+1) (g : arc a c < arc a b+1) : Near b c := by
  rw [Near,arc_diff v w o]
  split
  · left;linarith
  right;linarith

end
end EpsNets3D.Transversals.Circle
