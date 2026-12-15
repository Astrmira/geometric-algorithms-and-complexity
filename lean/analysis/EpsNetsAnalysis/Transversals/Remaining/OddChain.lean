module

public import EpsNetsAnalysis.Transversals.Remaining.WireMass

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {n g : ℕ} {X : Type}

def front (a : X) (u : Fin n → X) (i : Fin (n+1)) : X :=
  Fin.cases (motive:=fun _ => X) a u i
def back (b : X) (u : Fin n → X) (i : Fin (n+1)) : X :=
  Fin.lastCases (motive:=fun _ => X) b u i

@[simp] theorem front_start (a : X) (u : Fin n → X) : front a u 0 = a := rfl
@[simp] theorem back_end (b : X) (u : Fin n → X) : back b u (Fin.last n) = b :=
  Fin.lastCases_last
@[simp] theorem front_succ (a : X) (u : Fin n → X) (i : Fin n) : front a u i.succ = u i :=
  Fin.cases_succ i
@[simp] theorem back_cast (b : X) (u : Fin n → X) (i : Fin n) : back b u i.castSucc = u i :=
  Fin.lastCases_castSucc i

theorem front_map {Y : Type} (f : X → Y) (a : X) (u : Fin n → X) (i : Fin (n+1)) :
    f (front a u i) = front (f a) (fun j => f (u j)) i := by
  cases i using Fin.cases <;> simp

theorem back_map {Y : Type} (f : X → Y) (b : X) (u : Fin n → X) (i : Fin (n+1)) :
    f (back b u i) = back (f b) (fun j => f (u j)) i := by
  cases i using Fin.lastCases <;> simp

theorem front_sum (f : X → ℕ) (a : X) (u : Fin n → X) :
    ∑ i, f (front a u i) = f a + ∑ i, f (u i) := by
  rw [Fin.sum_univ_succ];simp

theorem back_sum (f : X → ℕ) (b : X) (u : Fin n → X) :
    ∑ i, f (back b u i) = (∑ i, f (u i)) + f b := by
  rw [Fin.sum_univ_castSucc];simp

def changeBit (a b : Bool) (u : Fin n → Bool) (i : Fin (n+1)) :=
  xor (front a u i) (back b u i)
def changes (a b : Bool) (u : Fin n → Bool) := size (changeBit a b u)

theorem odd_bound (a b : Bool) (u : Fin (2*g) → Bool) :
    changes a b u ≤ 2*g+(xor a b).toNat := by
  have p (v w : Bool) : (xor v w).toNat + 2*(v && w).toNat = v.toNat + w.toNat := by
    cases v <;> cases w <;> decide
  have q := sum_congr (rfl : (univ : Finset (Fin (2*g+1))) = univ)
    (fun i _ => p (front a u i) (back b u i))
  rw [sum_add_distrib,← mul_sum,sum_add_distrib,front_sum,back_sum] at q
  have d (v : Bool) : v.toNat ≤ 1 := by cases v <;> decide
  have t := sum_le_sum (s:=univ) fun i _ => d (changeBit a b u i)
  rw [sum_const,card_univ,Fintype.card_fin,smul_eq_mul,mul_one] at t
  unfold changes size changeBit
  unfold changeBit at t
  have y := p a b
  omega

end
end EpsNets3D.Transversals.LongGap
