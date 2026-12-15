module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenMeaning

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

variable {m n : ℕ} {W : ℕ → ℕ} {q : Board m W n}
  {A B i j k l x y z : ℕ}

def M2 (i j : ℕ) := Nat.lor (bit i) (bit j)
def M3 (i j k : ℕ) := Nat.lor (bit i) (M2 j k)
def M4 (i j k l : ℕ) := Nat.lor (bit i) (M3 j k l)
def M5 (i j k l x : ℕ) := Nat.lor (bit i) (M4 j k l x)

theorem Board.s2 (q : Board m W n) (a : i < 11) (b : j < 11) :
    sel q.f (M2 i j) = {q.f i,q.f j} := by rw [M2,sel_put _ a,sel_bit _ b]

theorem Board.s3 (q : Board m W n) (a : i < 11) (b : j < 11) (c : k < 11) :
    sel q.f (M3 i j k) = {q.f i,q.f j,q.f k} := by rw [M3,sel_put _ a,q.s2 b c]

theorem Board.s4 (q : Board m W n) (a : i < 11) (b : j < 11) (c : k < 11) (d : l < 11) :
    sel q.f (M4 i j k l) = {q.f i,q.f j,q.f k,q.f l} := by rw [M4,sel_put _ a,q.s3 b c d]

theorem Board.s5 (q : Board m W n) (a : i < 11) (b : j < 11) (c : k < 11)
    (d : l < 11) (e : x < 11) :
    sel q.f (M5 i j k l x) = {q.f i,q.f j,q.f k,q.f l,q.f x} := by
  rw [M5,sel_put _ a,q.s4 b c d e]

def in5 (i j k l x : ℕ) : Bool :=
  decide (i < 11) && decide (j < 11) && decide (k < 11) &&
    decide (l < 11) && decide (x < 11)

theorem Board.dnonzero (q : Board m W n) (i j k l x : ℕ)
    (h : in5 i j k l x = true) (sz : weight (M5 i j k l x) 11 = 5) :
    q.D i j k l x ≠ 0 := by
  simp only [in5,Bool.and_eq_true,decide_eq_true_eq] at h
  obtain ⟨⟨⟨⟨a,b⟩,c⟩,d⟩,e⟩ := h
  have wh := q.wheel
  unfold Start at wh
  apply mul_ne_zero wh.nz
  apply q.hull.br_ne
  rw [← q.s5 a b c d e,q.uniq.card,sz]

theorem Board.dpos (q : Board m W n) (i j k l x : ℕ) (h : 0 < q.D i j k l x) :
    Signed true (q.D i j k l x) := h

theorem Board.dneg (q : Board m W n) (i j k l x : ℕ)
    (bd : in5 i j k l x = true) (sz : weight (M5 i j k l x) 11 = 5)
    (h : ¬ 0 < q.D i j k l x) : Signed false (q.D i j k l x) :=
  lt_of_le_of_ne (le_of_not_gt h) (q.dnonzero i j k l x bd sz)

theorem Board.flip0 (q : Board m W n) (i j k l x : ℕ) (p : Bool)
    (h : Signed p (q.D i j k l x)) :
    Signed (!p) (q.D j i k l x) := by
  unfold D
  rw [br_swap0 q.v (q.f i) (q.f j) (q.f k) (q.f l) (q.f x),mul_neg]
  exact h.flip

theorem Board.flip1 (q : Board m W n) (i j k l x : ℕ) (p : Bool)
    (h : Signed p (q.D i j k l x)) :
    Signed (!p) (q.D i k j l x) := by
  unfold D
  rw [br_swap1 q.v (q.f i) (q.f j) (q.f k) (q.f l) (q.f x),mul_neg]
  exact h.flip

theorem Board.flip2 (q : Board m W n) (i j k l x : ℕ) (p : Bool)
    (h : Signed p (q.D i j k l x)) :
    Signed (!p) (q.D i j l k x) := by
  unfold D
  rw [br_swap2 q.v (q.f i) (q.f j) (q.f k) (q.f l) (q.f x),mul_neg]
  exact h.flip

theorem Board.flip3 (q : Board m W n) (i j k l x : ℕ) (p : Bool)
    (h : Signed p (q.D i j k l x)) :
    Signed (!p) (q.D i j k x l) := by
  unfold D
  rw [br_swap3 q.v (q.f i) (q.f j) (q.f k) (q.f l) (q.f x),mul_neg]
  exact h.flip

end
end EpsNets3D.Transversals.Eleven
