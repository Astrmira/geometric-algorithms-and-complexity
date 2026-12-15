module

public import Mathlib.LinearAlgebra.Matrix.Notation
public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Positivity
public import Mathlib.Tactic.Ring
public import Mathlib.Tactic.FinCases
public import Mathlib.Tactic.NormNum

@[expose] public section

namespace EpsNets3D.Transversals.Words
noncomputable section
open Finset

/-- 四个系数从常数项起排列。允许最高一项为零。 -/
structure Cubic (K : Type) where
  a : K
  b : K
  c : K
  d : K

def val {K} [CommRing K] (p : Cubic K) (x : K) := p.a + p.b*x + p.c*x^2 + p.d*x^3
def slope (p : Cubic ℤ) (x : ℤ) := p.b + 2*p.c*x + 3*p.d*x^2
def real (p : Cubic ℤ) : Cubic ℝ := ⟨p.a,p.b,p.c,p.d⟩
def diff (p q : Cubic ℤ) : Cubic ℤ := ⟨p.a-q.a,p.b-q.b,p.c-q.c,p.d-q.d⟩

def bounded (p : Cubic ℤ) :=
  |p.a| ≤ 13 ∧ |p.b| ≤ 13 ∧ |p.c| ≤ 13 ∧ |p.d| ≤ 13

instance (p : Cubic ℤ) : Decidable (bounded p) := by unfold bounded; infer_instance

/-- 两条射线使用向外的幂基。中间开区间使用三次 Bernstein 基。 -/
def control (n i : ℕ) (p : Cubic ℤ) : Cubic ℤ :=
  let x := (i:ℤ)
  if i = 0 then ⟨val p 1, -slope p 1, p.c + 3*p.d, -p.d⟩
  else if i+1 = n then ⟨val p x, slope p x, p.c + 3*p.d*x, p.d⟩
  else ⟨val p x, 3*val p x + slope p x, 3*val p (x+1) - slope p (x+1), val p (x+1)⟩

def good (p : Cubic ℤ) :=
  0 ≤ p.a ∧ 0 ≤ p.b ∧ 0 ≤ p.c ∧ 0 ≤ p.d ∧ 0 < p.a + p.b + p.c + p.d

instance (p : Cubic ℤ) : Decidable (good p) := by unfold good; infer_instance

/-- 首段还可对非常数项提出一次因子，用判别式检验余下的二次式。 -/
def certified (n i : ℕ) (p : Cubic ℤ) :=
  let q := control n i p
  good q ∨ (i = 0 ∧ 0 ≤ q.a ∧ 0 < q.d ∧ q.c^2 < 4*q.b*q.d)

instance (n i : ℕ) (p : Cubic ℤ) : Decidable (certified n i p) := by
  unfold certified
  infer_instance

def window (n i : ℕ) (x : ℝ) := (i = 0 ∨ (i:ℝ) < x) ∧ (i+1 = n ∨ x < i+1)

def separated {n : ℕ} {α : Type} (w : Fin n → α) :=
  ∀ i j : Fin n, i.val + 1 = j.val → w i ≠ w j

def third {n : ℕ} {α : Type} (w : Fin n → α) :=
  ∀ i j k l m : Fin n, i < j → j < k → k < l → l < m → w i ≠ w j →
    w i = w k → w k = w m → w j ≠ w l

def exact_word {n : ℕ} {α : Type} (w : Fin n → α) (P : α → Cubic ℤ) :=
  ∀ i j : Fin n, w i ≠ w j → ∀ x, window n i.val x →
    val (real (P (w j))) x < val (real (P (w i))) x

/-- 一行证书只含整数。字母编号为第一次出现的位置，空位补零。 -/
structure Form where
  size : ℕ
  word : Fin 5 → Fin 5
  table : Fin 5 → Cubic ℤ

def Form.valid (f : Form) :=
  (∀ j, bounded (f.table j)) ∧
  ∀ i j : Fin 5, i.val < f.size → j.val < f.size → f.word i ≠ f.word j →
    certified f.size i.val (diff (f.table (f.word i)) (f.table (f.word j)))

instance (f : Form) : Decidable f.valid := by unfold Form.valid; infer_instance

end
end EpsNets3D.Transversals.Words
