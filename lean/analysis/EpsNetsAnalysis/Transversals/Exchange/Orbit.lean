module

public import Mathlib.Data.Fintype.Perm
public import EpsNetsAnalysis.Transversals.Exchange.Mask

@[expose] public section

namespace EpsNets3D.Transversals.Exchange
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Mark Prob
variable {m n H k q r a b l d : ℕ} {p t u v : ℝ}


variable {A : Type} [Fintype A] [DecidableEq A]
abbrev Wheels (A : Type) (q : ℕ) := A → Equiv.Perm (Fin q)
abbrev Rows (A : Type) (q : ℕ) := A → Fin q → Bool

def spin (π : Wheels A q) (z : Rows A q) : Rows A q := fun j i => z j ((π j).symm i)
def turn (π : Wheels A q) : Rows A q ≃ Rows A q where
  toFun := spin π
  invFun z j i := z j (π j i)
  left_inv := by intro z;funext j i;simp [spin]
  right_inv := by intro z;funext j i;simp [spin]

def trial (P : A → Law Bool) (q : ℕ) :=
  product (fun j => product fun _ : Fin q => P j)

theorem spin_avg (π : Wheels A q) (P : A → Law Bool) (f : Rows A q → ℝ) :
    (trial P q).avg (fun z => f (spin π z)) = (trial P q).avg f := by
  refine Fintype.sum_equiv (turn π) _ _ fun z => ?_
  simp only [trial,product,turn,Equiv.coe_fn_mk,spin]
  congr 1
  apply prod_congr rfl
  intro i _
  exact (Equiv.prod_comp (π i).symm (fun j => (P i).mass (z i j))).symm

def adjust (τ : Wheels A q) : Wheels A q ≃ Wheels A q where
  toFun π i := (τ i).trans (π i)
  invFun π i := (τ i).symm.trans (π i)
  left_inv := by intro π;ext i j;simp
  right_inv := by intro π;ext i j;simp

def orbit (f : Rows A q → ℝ) (x : Rows A q) :=
  (Law.uniform (Wheels A q)).avg (fun π => f (spin π x))

theorem orbit_fix (f : Rows A q → ℝ) (x : Rows A q) (τ : Wheels A q) :
    orbit f (spin τ x) = orbit f x := by
  exact Fintype.sum_equiv (adjust τ) _ _ (fun _ => rfl)

theorem orbit_avg (f : Rows A q → ℝ) (P : A → Law Bool) :
    (trial P q).avg (orbit f) = (trial P q).avg f := by
  unfold orbit
  rw [Law.avg_swap _ _ (fun z π => f (spin π z))]
  simp only [spin_avg,Law.avg_const]

def Rising (f : Rows A q → ℝ) :=
  ∀ x y, (∀ j i, x j i = true → y j i = true) → f x ≤ f y

theorem orbit_le {f : Rows A q → ℝ} (h : Rising f) (x y : Rows A q)
    (s : ∀ i,count (x i) ≤ count (y i)) : orbit f x ≤ orbit f y := by
  choose τ v using fun i => mask_embed (s i)
  rw [←orbit_fix f x τ]
  apply Law.avg_le
  intro π
  apply h
  intro j i c
  have u := v j _ c
  simpa only [spin,Equiv.apply_symm_apply] using u

end
end EpsNets3D.Transversals.Exchange
