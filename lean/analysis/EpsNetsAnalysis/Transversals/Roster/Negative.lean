module

public import EpsNetsAnalysis.Transversals.Roster.Data

@[expose] public section

namespace EpsNets3D.Transversals.Roster
noncomputable section
open scoped Classical
open Finset FiniteBallTables

def sq (p : IntPt3) := p.1^2 + p.2.1^2 + p.2.2^2

def diff (r e : Fin 4) (f : IntPt3 → ℤ) :=
  (pair r e).2.2 * (f (site (pair r e).2.1) - f (site (pair r e).1))

def total (r : Fin 4) (f : IntPt3 → ℤ) :=
  diff r 0 f + diff r 1 f + diff r 2 f + diff r 3 f

set_option maxRecDepth 8192
set_option maxHeartbeats 1500000

theorem signs : ∀ r e,
    hit (omitted r).1 (omitted r).2 (pair r e).1 ∧
    ¬ hit (omitted r).1 (omitted r).2 (pair r e).2.1 ∧ 0 < (pair r e).2.2 := by
  decide +kernel

theorem balance : ∀ r, total r Prod.fst = 0 ∧ total r (fun p => p.2.1) = 0 ∧
    total r (fun p => p.2.2) = 0 ∧ total r sq < 0 := by
  decide +kernel

def power (B : ContinuousBall3 ℝ) (p : IntPt3) :=
  ((p.1:ℝ)-B.cx)^2 + ((p.2.1:ℝ)-B.cy)^2 + ((p.2.2:ℝ)-B.cz)^2

theorem test (B : ContinuousBall3 ℝ) (p : IntPt3) :
    B.contains (embed p) ↔ power B p < B.rSq := by
  simp only [power,pow_two]
  rfl

def form (B : ContinuousBall3 ℝ) (f : (IntPt3 → ℤ) → ℤ) : ℝ :=
  f sq - 2*B.cx*(f Prod.fst:ℝ) - 2*B.cy*(f (fun p => p.2.1):ℝ) -
    2*B.cz*(f (fun p => p.2.2):ℝ)

theorem identity (B : ContinuousBall3 ℝ) (r e : Fin 4) :
    form B (diff r e) = ((pair r e).2.2:ℝ) *
      (power B (site (pair r e).2.1) - power B (site (pair r e).1)) := by
  unfold form diff power sq
  push_cast
  ring

theorem combine (B : ContinuousBall3 ℝ) (r : Fin 4) :
    form B (total r) = form B (diff r 0) + form B (diff r 1) +
      form B (diff r 2) + form B (diff r 3) := by
  unfold form total
  push_cast
  ring

theorem impossible (r : Fin 4) (B : ContinuousBall3 ℝ)
    (s : ∀ a, B.contains (embed (site a)) ↔ hit (omitted r).1 (omitted r).2 a) :
    False := by
  have p (e) : 0 < form B (diff r e) := by
    obtain ⟨a,b,c⟩ := signs r e
    have u := (test _ _).mp ((s _).mpr a)
    have v := not_lt.mp (mt (test _ _).mpr (mt (s _).mp b))
    rw [identity]
    exact mul_pos (by exact_mod_cast c) (sub_pos.mpr (u.trans_le v))
  have t : 0 < form B (total r) := by
    rw [combine]
    exact add_pos (add_pos (add_pos (p _) (p _)) (p _)) (p _)
  obtain ⟨x,y,z,d⟩ := balance r
  simp only [form,x,y,z,Int.cast_zero,mul_zero,sub_zero] at t
  exact d.not_ge (Int.cast_pos.mp t).le

end
end EpsNets3D.Transversals.Roster
