module

public import EpsNetsAnalysis.Transversals.Polyhedral.Maximal

@[expose] public section

namespace EpsNets3D.Transversals.Segments
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module Polyhedral
variable {E I J K : Type} [AddCommGroup E] [Module ℝ E]
  {x y c : E} {P : I → Form E} {D : J → Form E} {B : K → Form E} {f : Form E}


/-- 当线性形式在给定方向上为正时，最小端点选负号。零方向固定为正号。 -/
def sign (a : ℝ) := decide (0 < a)
def flip (b : Bool) (a : ℝ) := if b then -a else a
def turn (b : Bool) (f : Form E) := if b then -f else f

@[simp] theorem turn_eval (b : Bool) (f : Form E) (x : E) :
    turn b f x=flip b (f x) := by cases b <;> simp [flip,turn]

theorem least (a : ℝ) (b : Bool) : -|a| ≤ flip b a := by
  cases b
  · exact neg_abs_le a
  exact neg_le_neg (le_abs_self _)

theorem best (a : ℝ) : flip (sign a) a = -|a| := by
  by_cases h : 0 < a
  · simp [flip,sign,h,abs_of_pos h]
  simp [flip,sign,h,abs_of_nonpos (le_of_not_gt h)]

theorem exact_sign {a : ℝ} {b : Bool} (p : a ≠ 0) (e : flip b a= -|a|) : b=sign a := by
  rcases lt_or_gt_of_ne p with h|h
  · simp [sign,h.not_gt]
    cases b
    · rfl
    simp [flip,abs_of_neg h] at e
    linarith
  simp [sign,h]
  cases b
  · simp [flip,abs_of_pos h] at e
    linarith
  rfl

def Generic (D : J → Form E) (x : E) := ∀ j,D j ≠ 0 → D j x ≠ 0

def Mark (D : J → Form E) :=
  {m : J → Bool // ∃ x,Generic D x ∧ ∀ j,m j=sign (D j x)}

instance [Fintype J] (D : J → Form E) : Fintype (Mark D) := by unfold Mark;infer_instance

theorem mark_count [Fintype J] (D : J → Form E) :
    Fintype.card (Mark D) ≤ 2^Fintype.card J := by
  have h := Fintype.card_le_of_injective (fun m : Mark D => m.val) Subtype.val_injective
  simpa [Fintype.card_fun] using h

def Stable (D : J → Form E) (m : Mark D) (x : E) :=
  ∀ j,D j x ≠ 0 → m.val j=sign (D j x)

theorem marked (m : Mark D) : ∃ x,Generic D x ∧ ∀ j,m.val j=sign (D j x) := m.property

theorem stable_iff (m : Mark D) (x : E) :
    Stable D m x ↔ ∀ j,flip (m.val j) (D j x) = -|D j x| := by
  constructor
  · intro h j
    by_cases p : D j x=0
    · simp [p,flip]
    rw [h _ p,best]
  exact fun h j p => exact_sign p (h j)

end
end EpsNets3D.Transversals.Segments
