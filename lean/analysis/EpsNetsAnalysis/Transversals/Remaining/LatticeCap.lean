module

public import EpsNetsAnalysis.Transversals.Remaining.CoreCap

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {R n k h N : ℕ} {J T : Type} [Fintype J] (L : Layout R n k h J T)

def rawCap (n k h : ℕ) (u : ℤ) := (4*u+1)^2*coreCap n k h + u

theorem coreCap_nonneg (n k h : ℕ) : 0 ≤ coreCap n k h := by
  unfold coreCap factorCap vertexCap testCap
  positivity

theorem Layout.cap_raw {u : ℤ} (z : L.cage.cap ≤ u) (x : Sites R n k T) :
    sq (L.raw x) ≤ rawCap n k h u := by
  have p := L.cage.nonneg
  have p2 := coreCap_nonneg n k h
  unfold rawCap
  rcases x with i|v
  · rw [Layout.raw,join_sq,sq_nil,zero_add]
    exact le_add_of_nonneg_of_le (by positivity) ((L.cage.root_le _).trans z)
  rw [Layout.raw,join_sq,times_sq,Layout.factor]
  have b := L.cap_core v
  have a := sq_nonneg (L.core v)
  have e := (L.tail_small v).trans z
  gcongr

open DistinctDistances

def endCap (N n k h : ℕ) (u : ℤ) :=
  ((mark N N:ℤ)+1)^2*(rawCap n k h u+1)

theorem mark_mono {a b : ℕ} (p : a ≤ b) : mark a a ≤ mark b b := by
  unfold mark;gcongr

variable [Fintype T]

theorem Layout.cap_final {u : ℤ} (z : L.cage.cap ≤ u)
    (w : Fintype.card (Sites R n k T) ≤ N) (x : Sites R n k T) :
    sq (L.place x) ≤ endCap N n k h u := by
  have p := L.cap_raw z x
  have m : (scaleBy (Sites R n k T):ℤ) ≤ (mark N N:ℤ)+1 := by
    unfold scaleBy
    exact_mod_cast Nat.succ_le_succ (mark_mono w)
  have t : (mark (Fintype.card (Sites R n k T)) (serial x):ℤ) ≤ (mark N N:ℤ)+1 := by
    have b := (DistinctDistances.ordered (N:=Fintype.card (Sites R n k T)) (serial_lt x)).le.trans (mark_mono w)
    omega
  rw [Layout.place,untie,join_sq,times_sq,one_sq,endCap,mul_add,mul_one]
  have a := sq_nonneg (L.raw x)
  gcongr

theorem Layout.coordinate_bound {u : ℤ} (z : L.cage.cap ≤ u)
    (w : Fintype.card (Sites R n k T) ≤ N) (x : Sites R n k T) (j) :
    |L.place x j| ≤ endCap N n k h u := by
  have b := (coord_sq (L.place x) j).trans (L.cap_final z w x)
  have t : ∀ v : ℤ, |v| ≤ v^2 := by
    intro v
    by_cases zero : v=0
    · simp [zero]
    have m : 1 ≤ |v| := by have := abs_pos.mpr zero;omega
    rw [← sq_abs,pow_two]
    exact le_mul_of_one_le_right (abs_nonneg _) m
  exact (t _).trans b

end
end EpsNets3D.Transversals.Parametric
