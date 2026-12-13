module

public import EpsNetsAnalysis.Transversals.Circle.Arc

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

def shift (a b : ℝ) := if arc a b < 3 then arc a b else arc a b - 6

theorem from_shift (h : Fits a b) (g : Fits a c) (o : Fits b c)
    (s : shift a b ≤ shift a c) : arc b c = shift a c-shift a b := by
  rw [arc_diff h g o]
  have v := h.lt
  have w := g.le
  unfold shift at *
  split_ifs at * <;> linarith [g.lt,h.le]

theorem Near.close (v : Fits a b) (h : Near a b) : -1 < shift a b ∧ shift a b < 1 := by
  unfold shift
  rcases h with h|h <;> split <;> constructor <;> linarith [v.le,v.lt]

theorem shift_negative (v : Fits a b) (e : shift a b < 0) : arc b a = -shift a b := by
  rcases opposite a b with u|rfl
  · unfold shift at *
    split_ifs at * <;> linarith [v.le]
  simp [shift] at e

theorem pair_close (h : Fits a b) (g : Fits a c) (o : Fits b c)
    (e : Near a b) (w : Near a c) : -2 < shift b c ∧ shift b c < 2 := by
  have p := e.close h
  have q := w.close g
  have t : arc b c < 2 ∨ 4 < arc b c := by
    rcases le_total (shift a b) (shift a c) with v|v
    · left;rw [from_shift h g o v];linarith
    rcases opposite b c with u|rfl
    · right;rw [from_shift g h o.flip v] at u;linarith
    left;simp
  unfold shift
  rcases t with t|t <;> split <;> constructor <;> linarith [o.le,o.lt]

theorem short_covered (v : Fits a b) (w : Fits a c) (o : Fits b c)
    (h : Near a b) (g : Near a c) (s : shift a b ≤ shift a c) :
    arc b c < 1 ∨ (arc b a < 1 ∧ arc b c < arc b a+1) := by
  have t := g.close w
  rw [from_shift v w o s]
  by_cases l : shift a b < 0
  · right;rw [shift_negative v l]
    constructor <;> linarith [h.close v]
  left;linarith

end
end EpsNets3D.Transversals.Circle
