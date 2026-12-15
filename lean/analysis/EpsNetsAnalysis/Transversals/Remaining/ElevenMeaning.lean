module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenBoard
public import EpsNetsAnalysis.Transversals.Resolution.Core

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

variable {m n : ℕ} {W : ℕ → ℕ} {q : Board m W n}
  {A B i j k l x y z : ℕ}

def Board.F (q : Board m W n) (A : ℕ) := Face q.v (sel q.f A)
def Board.C (q : Board m W n) (A : ℕ) := Cut q.v (sel q.f A)

def Board.D (q : Board m W n) (i j k l x : ℕ) :=
  q.s * br q.v (q.f i) (q.f j) (q.f k) (q.f l) (q.f x)

def Board.past (q : Board m W n) (j A : ℕ) := Seen q.v q.f j A

def Board.same (q : Board m W n) (t k : ℕ) :=
  Agree (wordAt q.v q.f m W) (wordAt q.v (q.f ∘ rename m t) m W) k

-- 标签描述面、切割、五列方向或两种前缀。任意标签数组都只指定一种赋值。
def digit (a i : Nat) := Nat.land (Nat.shiftRight a (Nat.mul 4 i)) 15

def Board.meaning (q : Board m W n) (u : ℕ) : Prop :=
  let a := Nat.shiftRight u 3
  let tag := Nat.land u 7
  if tag = 0 then q.F a
  else if tag = 1 then q.C a
  else if tag = 2 then 0 < q.D (digit a 0) (digit a 1) (digit a 2) (digit a 3) (digit a 4)
  else if tag = 3 then q.past (Nat.shiftRight a 11) (Nat.land a 2047)
  else q.same (Nat.shiftRight a 11) (Nat.land a 2047)

def Board.assignment (q : Board m W n) (labels : ℕ → ℕ) : Resolution.Assignment :=
  fun i => q.meaning (labels i)

def Signed (p : Bool) (x : ℝ) : Prop := if p then 0 < x else x < 0

theorem Signed.flip {p : Bool} {x : ℝ} (h : Signed p x) : Signed (!p) (-x) := by
  cases p <;> simpa [Signed] using h

theorem Signed.prod {p r : Bool} {a b : ℝ} (h : Signed p a) (g : Signed r b) :
    Signed (p == r) (a*b) := by
  cases p <;> cases r <;> simp [Signed] at h g ⊢
  · exact mul_pos_of_neg_of_neg h g
  · exact mul_neg_of_neg_of_pos h g
  · exact mul_neg_of_pos_of_neg h g
  exact mul_pos h g

theorem Signed.plus {p : Bool} {a b : ℝ} (h : Signed p a) (g : Signed p b) :
    Signed p (a+b) := by
  cases p <;> simp [Signed] at h g ⊢
  · exact add_neg h g
  exact add_pos h g

theorem Signed.bad {p : Bool} {a : ℝ} (h : Signed p a) (e : a = 0) : False := by
  cases p <;> simp [Signed,e] at h

end
end EpsNets3D.Transversals.Eleven
