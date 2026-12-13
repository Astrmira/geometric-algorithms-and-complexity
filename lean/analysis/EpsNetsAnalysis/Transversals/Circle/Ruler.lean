module

public import EpsNetsAnalysis.Transversals.Circle.Angular

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

structure Ruler (f : I → ℝ) : Prop where
  lo : ∀ i, 0 ≤ f i
  hi : ∀ i, f i ≤ 5
  sep : ∀ i j, f i < f j+1 → f j < f i+1 → i=j

variable {f : I → ℝ}

def Ruler.bin (h : Ruler f) (i : I) : Fin 6 :=
  ⟨⌊f i⌋₊,by
    have b := Nat.floor_le (h.lo i)
    have c : (⌊f i⌋₊:ℝ) < 6 := by linarith [h.hi i]
    exact_mod_cast c⟩

theorem Ruler.inj (h : Ruler f) : Function.Injective h.bin := by
  intro i j e
  have t : ⌊f i⌋₊ = ⌊f j⌋₊ := congrArg Fin.val e
  have u := Nat.lt_floor_add_one (f i)
  have w := Nat.floor_le (h.lo i)
  rw [t] at u w
  apply h.sep <;> linarith [Nat.lt_floor_add_one (f j), Nat.floor_le (h.lo j)]

theorem Ruler.six [Fintype I] (h : Ruler f) : Fintype.card I ≤ 6 :=
  (Fintype.card_le_of_injective _ h.inj).trans_eq (Fintype.card_fin _)

theorem Ruler.tight [Fintype I] (h : Ruler f) (a : 6 ≤ Fintype.card I) :
    ∃ t : Fin 6 ≃ I, ∀ j, f (t j) = j.val := by
  let e := Equiv.ofBijective h.bin ((Fintype.bijective_iff_injective_and_card _).mpr
    ⟨h.inj,h.six.antisymm a |>.trans (Fintype.card_fin _).symm⟩)
  let t := e.symm
  have r (j) : ⌊f (t j)⌋₊ = (j:Fin 6).val := congrArg Fin.val (e.apply_symm_apply j)
  have w (j : Fin 6) : (j.val:ℝ) ≤ f (t j) ∧ f (t j) < j.val+1 := by
    have l := Nat.floor_le (h.lo (t j))
    have u := Nat.lt_floor_add_one (f (t j))
    rw [r] at l u
    exact ⟨l,u⟩
  refine ⟨t,fun j => le_antisymm ?_ (w j).1⟩
  suffices g : ∀ (k : ℕ) (j : Fin 6), 5-j.val=k → f (t j) ≤ j.val by exact g _ _ rfl
  intro k
  induction k with
  | zero =>
    intro i b
    rw [show i.val=5 by omega,Nat.cast_ofNat]
    exact h.hi _
  | succ k ih =>
    intro i b
    let l : Fin 6 := ⟨i.val+1,by omega⟩
    have u : (l.val:ℝ) = (i.val:ℝ)+1 := by simp [l]
    have p := ih l (by dsimp [l];omega)
    by_contra! o
    have e' := h.sep (t i) (t l) (by linarith [(w l).1,(w i).2]) (by linarith)
    have q := congrArg Fin.val (t.injective e')
    dsimp [l] at q
    omega

end
end EpsNets3D.Transversals.Circle
