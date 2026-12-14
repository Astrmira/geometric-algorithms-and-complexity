module

public import EpsNetsAnalysis.Transversals.Remaining.FlippedWire

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g : ℕ}

def paint (p : Bool) : Pin → Bool := ![p,!p,true]
def fill (g : ℕ) (p : Bool) (v : Side g) := paint p v.1

theorem fill_mark (g : ℕ) (p : Bool) : fill g p (knot g) = p := rfl

theorem fill_clean (p : Bool) (r : Side g) : fault (wire g r) (fill g p) = 0 := by
  change parity p (!p) true = 0
  cases p <;> decide

theorem fill_two (g : ℕ) (p : Bool) :
    ∑ i, (fill g p (wire g (origin g) i)).toNat = 2 := by
  rw [slots]
  change p.toNat + ((!p).toNat + true.toNat) = 2
  cases p <;> decide

theorem fill_size (g : ℕ) (p : Bool) : size (fill g p) = 2*sheets g := by
  unfold size
  rw [← part g 0]
  have t (s : Sheet g) : ∑ a, (fill g p (wire g (0,s) a)).toNat = 2 := fill_two g p
  simp_rw [t]
  rw [sum_const,card_univ,smul_eq_mul,mul_comm]
  rfl

theorem fill_arm (g : ℕ) (p w : Bool) :
    (∑ r, armCost (fill g p) p r) + parity (fill g p (knot g)) p w = w.toNat := by
  have t (r) : armCost (fill g p) p r = 0 :=
    (undivided (fill g p) r).trans (fill_clean p r)
  simp_rw [t,fill_mark,sum_const_zero,zero_add]
  cases p <;> cases w <;> decide

theorem split_pay (x : Side g → Bool) (p w : Bool) :
    size x + w.toNat ≤
      2*sheets g + ((∑ r, armCost x p r) + parity (x (knot g)) p w) := by
  have t := arm_le x p
  have u : ∀ y a b : Bool,
      b.toNat ≤ (if a=y then 0 else 1) + parity y a b := by decide
  have b := u (x (knot g)) p w
  omega

end
end EpsNets3D.Transversals.LongGap
