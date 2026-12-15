module

public import EpsNetsAnalysis.Transversals.Lattice.Alternating
public import EpsNetsAnalysis.Transversals.Lattice.Tables

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

namespace Chart

/-- 端口已选定时的一份内部列清单。 -/
def Plan (D : Chart) (active : Finset ℕ) (c : ℕ) : Prop :=
  ∃ inside : List ℕ, inside.length = c ∧
    (∀ j ∈ inside, j < D.width ∧ j ∉ D.ports ∧ D.outside.testBit j = false) ∧
    ∀ r ∈ D.rows, ∃ j, (j ∈ inside ∨ j ∈ active) ∧ r.testBit j = true

def bitSet (i : ℕ) (a : Bool) : Finset ℕ := if a then {i} else ∅

theorem pair_plan {D : Chart} (cert : D.check = true)
    {i j : ℕ} (p : D.ports = [i,j]) (ne : i ≠ j) (a b : Bool) :
    D.Plan (bitSet i a ∪ bitSet j b)
      (D.base - if a = true ∧ b = true then 1 else 0) := by
  have h := primal_witness cert (bitSet i a ∪ bitSet j b)
  have f : (∀ k ∈ D.ports, k ∈ bitSet i a ∪ bitSet j b) ↔ a = true ∧ b = true := by
    rw [p, List.forall_mem_cons, List.forall_mem_singleton]
    cases a <;> cases b <;> simp [bitSet, ne, Ne.symm ne]
  simp only [f] at h
  exact h

end Chart

/-- 三种双端口核心，按证书中的顺序读取两列。 -/
inductive Fitting
  | flip | shift | bend

namespace Fitting
open Chart

def data : Fitting → Chart
  | .flip => coreA
  | .shift => coreB
  | .bend => coreC

def left (_ : Fitting) : ℕ := 17

def right : Fitting → ℕ
  | .flip => 482
  | .shift => 534
  | .bend => 493

theorem checked (f : Fitting) : f.data.check = true := by
  cases f
  · exact checkedA
  · exact checkedB
  · exact checkedC

theorem ports (f : Fitting) : f.data.ports = [f.left, f.right] := by cases f <;> rfl

theorem plan (f : Fitting) (a b : Bool) :
    f.data.Plan (bitSet f.left a ∪ bitSet f.right b)
      (f.data.base - if a = true ∧ b = true then 1 else 0) :=
  Chart.pair_plan f.checked f.ports (by cases f <;> decide) a b

end Fitting

/-- 直线分为两点段和三点段，内部只用连续边。 -/
inductive Track
  | two | three
  | insert (f : Fitting)
  | join (l r : Track)

namespace Track

def length : Track → ℕ
  | .two => 2
  | .three => 3
  | .insert f => 2 * f.data.base
  | .join l r => l.length + r.length

theorem length_ge (t : Track) : 2 ≤ t.length := by
  induction t with
  | insert f => cases f <;> decide
  | _ => simp only [length]; omega

/-- 参数 m 代表尚未计入保底两个位置的额外点数。 -/
def straight : ℕ → Track
  | 0 => .two
  | 1 => .three
  | m + 2 => .join .two (straight m)

theorem straight_length (m : ℕ) : (straight m).length = m + 2 := by
  induction m using Nat.twoStepInduction with
  | zero | one => rfl
  | more m ih _ => simp only [straight, length, ih]; omega

def inside (n : ℕ) (a b : Bool) : ℕ := (n + 1 - a.toNat - b.toNat) / 2

/-- 计入连接处的唯一指定边，左右端口仍由外部负责。 -/
def Plan : Track → Bool → Bool → ℕ → Prop
  | .two, a, b, p =>
    ∃ d : Bool, (a = true ∨ d = true) ∧ (d = true ∨ b = true) ∧ p = d.toNat
  | .three, a, b, p =>
    ∃ d e : Bool, (a = true ∨ d = true) ∧ (d = true ∨ e = true) ∧
      (e = true ∨ b = true) ∧ p = d.toNat + e.toNat
  | .insert f, a, b, p =>
    f.data.Plan (Chart.bitSet f.left a ∪ Chart.bitSet f.right b) p
  | .join l r, a, b, p =>
    ∃ (d : Bool) (q s : ℕ), l.Plan a d q ∧ r.Plan d b s ∧ p = q + d.toNat + s

private theorem choose_join {n m : ℕ} (hn : 2 ≤ n) (hm : 2 ≤ m) (a b : Bool) :
    ∃ d : Bool, inside (n+m) a b = inside n a d + d.toNat + inside m d b := by
  rw [Bool.exists_bool]
  cases a <;> cases b <;> simp [inside] <;> omega

theorem realize (t : Track) (a b : Bool) :
    t.Plan a b (inside t.length a b) := by
  induction t generalizing a b with
  | two => cases a <;> cases b <;> simp [Plan, length, inside, Bool.exists_bool]
  | three => cases a <;> cases b <;> simp [Plan, length, inside, Bool.exists_bool]
  | insert f =>
    have eq : inside (2*f.data.base) a b =
        f.data.base - if a = true ∧ b = true then 1 else 0 := by
      cases a <;> cases b <;> simp [inside] <;> omega
    rw [Plan, length, eq]
    exact f.plan a b
  | join l r il ir =>
    obtain ⟨d, he⟩ := choose_join l.length_ge r.length_ge a b
    rw [Plan, length]
    exact ⟨d, _, _, il a d, ir d b, he⟩

def via (t : Track) (a b : Bool) (p : ℕ) :=
  ∃ q, t.Plan a b q ∧ p = a.toNat + q + b.toNat

theorem realize_odd {k : ℕ} {t : Track} (h : t.length = 2*k+1) (a b : Bool) :
    t.via a b (k+1 + if a = true ∧ b = true then 1 else 0) := by
  refine ⟨_, t.realize a b, ?_⟩
  cases a <;> cases b <;> simp [inside,h] <;> omega

end Track

end
end EpsNets3D.Transversals.Lattice
