module

public import EpsNetsAnalysis.Transversals.Seven.Labels
public import EpsNetsAnalysis.Transversals.Seven.Plane
public import EpsNetsAnalysis.Transversals.Seven.Shift
public import EpsNetsAnalysis.Transversals.Slots.Fraction

@[expose] public section

namespace EpsNets3D.Transversals.Rank.Seven
noncomputable section
open scoped Classical
open Finset


open Nav
variable {d t n m : ℕ} {i j : Fin 7} {a b c : ℤ}


def sites (d n : ℕ) (u : Fin n) : Space (d+2) :=
  let H : ℤ := 100*((n/7:ℕ)+1)
  place d (H*X (tag u)+offset u) (H*Y (tag u))

theorem same_edges (d : ℕ) (u v : Fin n) :
    Eucl (sites d n) u v ↔ R (tag u) (tag v) := by
  simp only [Eucl,sites,place_edge]
  exact shifted_iff _ _ (by positivity) (offsets u).1 (offsets u).2
    (offsets v).1 (offsets v).2

theorem copies (d : ℕ) (h : 7 ≤ n) : Expansion R (Eucl (sites d n)) tag where
  forward := fun u v => (same_edges d u v).mpr
  core := by
    intro i
    obtain ⟨v,rfl⟩ := onto h i
    exact ⟨v,rfl,fun u => (same_edges _ _ _).mp⟩

theorem inject (d : ℕ) (h : 7 ≤ n) : Function.Injective (sites d n) := by
  intro u v e
  have a : tag u=tag v := by
    by_contra p
    obtain ⟨k,g,r⟩ := separate _ _ p
    obtain ⟨w,rfl⟩ := onto h k
    have s := (same_edges d u w).mpr g
    rw [Eucl,e] at s
    exact r ((same_edges d _ _).mp s)
  apply tags a
  have y := place_x e
  rw [a] at y
  exact add_left_cancel y

theorem away (d n : ℕ) : Valid (sites d n) := by
  intro u e
  have a := (same_edges d u u).mpr (diagonal _)
  rw [Eucl,edge_iff,e] at a
  exact lt_irrefl _ a

structure IntegerFamily (x : Fin n → Space d) : Prop where
  inj : Function.Injective x
  valid : Valid x
  integral : ∀ u i,∃ z : ℤ,x u i=z
  size : opt (Eucl x)=3
  cost : lp (Eucl x)=7/3

theorem integer (d : ℕ) (h : 7 ≤ n) : IntegerFamily (sites d n) :=
  ⟨inject d h,away _ _,fun _ => place_integral _ _ _,((copies d h).same feasible).trans optimum,
    ((copies d h).same_lp feasible).trans fractional⟩

end
end EpsNets3D.Transversals.Rank.Seven
