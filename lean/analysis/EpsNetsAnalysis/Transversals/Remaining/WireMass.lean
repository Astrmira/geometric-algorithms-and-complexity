module

public import EpsNetsAnalysis.Transversals.Remaining.WireDepth

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {X Y : Type} {g : ℕ}

def size (x : X → Bool) [Fintype X] := ∑ u, (x u).toNat

def parity (a b c : Bool) := (xor (xor a b) c).toNat

def fault (J : Pin → X) (x : X → Bool) := parity (x (J 0)) (x (J 1)) (x (J 2))

def errors (A : Tri X Y) (x : X → Bool) [Fintype Y] := ∑ r, fault (A r) x

theorem slots {M : Type} [AddCommMonoid M] (f : Pin → M) :
    ∑ i, f i = f 0 + (f 1 + f 2) := by
  simp [Fin.sum_univ_succ]

theorem bit_sum (a b c : Bool) :
    a.toNat + b.toNat + c.toNat ≤ 2+parity a b c ∧
    (a.toNat + b.toNat + c.toNat)%2 = parity a b c ∧ parity a b c ≤ 1 := by
  cases a <;> cases b <;> cases c <;> decide

theorem row_le (J : Pin → X) (x : X → Bool) :
    ∑ i, (x (J i)).toNat ≤ 2 + fault J x := by
  rw [slots,← add_assoc]
  exact (bit_sum _ _ _).1

theorem row_mod (J : Pin → X) (x : X → Bool) :
    (∑ i, (x (J i)).toNat)%2 = fault J x := by
  rw [slots,← add_assoc]
  exact (bit_sum _ _ _).2.1

theorem part (g : ℕ) (b : Pin) (f : Side g → ℕ) :
    ∑ p : Sheet g, ∑ a, f (wire g (b,p) a) = ∑ x, f x := by
  rw [sum_comm,Fintype.sum_prod_type]
  refine sum_congr rfl fun a _ => ?_
  exact Equiv.sum_comp (Equiv.mulLeft (move (g:=g) (b,a))) (fun p => f (a,p))

theorem regular_wire (g : ℕ) : Regular (wire g) := by
  intro f
  rw [Fintype.sum_prod_type]
  simp_rw [part]
  simp

theorem part_bound (b : Pin) (x : Side g → Bool) :
    size x ≤ 2*sheets g + ∑ p, fault (wire g (b,p)) x := by
  unfold size
  rw [← part g b]
  have v := sum_le_sum (s:=univ) fun p _ => row_le (wire g (b,p)) x
  rw [sum_add_distrib,sum_const,card_univ,smul_eq_mul,mul_comm (Fintype.card _)] at v
  exact v

end
end EpsNets3D.Transversals.LongGap
