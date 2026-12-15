module

public import EpsNetsAnalysis.Transversals.Remaining.WireMass

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ}

def origin (g : ℕ) : Side g := (0,1)
def knot (g : ℕ) := wire g (origin g) 0

def splitCheck (g : ℕ) (r : Side g) (i : Pin) : Side g ⊕ Unit :=
  if r = origin g ∧ i = 0 then .inr () else .inl (wire g r i)

def armWord (x : Side g → Bool) (p : Bool) : Side g ⊕ Unit → Bool :=
  Sum.elim x (fun _ => p)

def armCost (x : Side g → Bool) (p : Bool) (r : Side g) :=
  fault (splitCheck g r) (armWord x p)

theorem unchanged (x : Side g → Bool) (p : Bool) {r : Side g} (ne : r ≠ origin g) :
    armCost x p r = fault (wire g r) x := by
  simp [armCost,fault,armWord,splitCheck,ne]

theorem turned (x : Side g → Bool) (p : Bool) :
    armCost x p (origin g) =
      parity p (x (wire g (origin g) 1)) (x (wire g (origin g) 2)) := by
  simp [armCost,fault,armWord,splitCheck]

theorem undivided (x : Side g → Bool) (r : Side g) :
    armCost x (x (knot g)) r = fault (wire g r) x := by
  by_cases m : r = origin g
  · rw [m,turned];rfl
  exact unchanged _ _ m

theorem miss (a b c p : Bool) (e : p ≠ a) (d : parity p b c = 0) :
    parity a b c = 1 := by
  cases a <;> cases b <;> cases c <;> cases p <;> revert d e <;> decide

theorem altered (x : Side g → Bool) (p : Bool) (ne : p ≠ x (knot g))
    (clean : ∀ r, armCost x p r = 0) :
    size x % 2 = 1 := by
  have u (s : Sheet g) :
      fault (wire g (0,s)) x = if s=1 then 1 else 0 := by
    by_cases h : s=1
    · rw [ite_eq_left h,h]
      have a := clean (origin g)
      rw [turned] at a
      exact miss _ _ _ _ ne a
    rw [ite_eq_right h,← unchanged x p (by simp [origin,h]),clean]
  unfold size
  rw [← part g 0,Finset.sum_nat_mod]
  simp_rw [row_mod,u]
  simp

theorem arm_le (x : Side g → Bool) (p : Bool) :
    size x + (if p=x (knot g) then 0 else 1) ≤ 2*sheets g + ∑ r, armCost x p r := by
  let f := fun b => ∑ s, armCost x p (b,s)
  have u (b : Pin) (d : b ≠ 0) : size x ≤ 2*sheets g + f b := by
    apply (part_bound b x).trans_eq
    unfold f
    congr 1
    exact sum_congr rfl fun s _ => (unchanged x p (r:=(b,s)) (by simp [origin,d])).symm
  have e : ∑ r, armCost x p r = f 0 + (f 1 + f 2) := by
    rw [Fintype.sum_prod_type]
    exact slots f
  have b := u 1 (by decide)
  have c := u 2 (by decide)
  split
  · omega
  next n =>
    by_contra! y
    have z : ∑ r, armCost x p r = 0 := by omega
    have a := altered x p n (fun r => Nat.eq_zero_of_le_zero
      ((single_le_sum (f:=armCost x p) (fun _ _ => Nat.zero_le _) (mem_univ r)).trans_eq z))
    omega

end
end EpsNets3D.Transversals.LongGap
