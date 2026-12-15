module

public import EpsNetsAnalysis.Transversals.Proof19.CopyValue

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Reduce
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J L K U V : Type} {R : I → J → Prop} {k n d : ℕ} {C B : ℝ}
variable [Fintype I] [Fintype L] [Fintype J] [Fintype U] [Fintype K]

def Transfer (R : I → J → Prop) (Q : U → V → Prop) (r : ℕ) :=
  opt Q ≤ r*(opt R + 3) ∧
  ∀ A, Cover Q A → ∃ S, Cover R S ∧ r*S.card ≤ A.card

theorem euclid [Nonempty J] [Nonempty K] (h : Solvable R)
    {x : Node I J K → Space d} (a : Rule R x) (e : Fintype.card (Block I J)^2 = Fintype.card K) :
    Transfer R (graph x) (Fintype.card K) := by
  constructor
  · apply (a.interval h).2.trans
    rw [e];exact le_of_eq (by ring)
  intro A w
  obtain ⟨r,S,l,p,q⟩ := a.cheapest h w
  exact ⟨S,l,le_trans (Nat.mul_le_mul_left _ ((Nat.le_succ _).trans p)) q⟩

theorem slack {l r o a s p : ℝ} (v : 0 < l) (w : 0 < r)
    (g : 0 ≤ C) (f : C < B) (h : 3*C ≤ (B-C)*l) (x : 1 ≤ o)
    (u : r*(l*s) ≤ a) (q : a ≤ C*p) (y : p ≤ r*(l*o+3)) :
    s ≤ B*o := by
  have j := (u.trans q).trans (mul_le_mul_of_nonneg_left y g)
  have m := mul_le_mul_of_nonneg_left x (mul_nonneg (sub_nonneg.mpr f.le) v.le)
  apply le_of_mul_le_mul_left _ v
  apply le_of_mul_le_mul_left _ w
  linarith [mul_le_mul_of_nonneg_left (h.trans (by simpa using m)) w.le]

omit [Fintype J] [Fintype U] in
theorem approximation [Nonempty J] [Nonempty L] {Q : U → V → Prop} (v : 0 < n)
    (h : Solvable R) (w : Transfer (many L R) Q n)
    (g : 0 ≤ C) (f : C < B) (l : 3*C ≤ (B-C)*Fintype.card L)
    (A : Finset U) (p : Cover Q A) (y : (A.card:ℝ) ≤ C*opt Q) :
    ∃ S, Cover R S ∧ (S.card:ℝ) ≤ B*opt R := by
  obtain ⟨T,u,r⟩ := w.2 A p
  obtain ⟨j,c,b⟩ := extract u
  have t := w.1
  rw [exact_cost h] at t
  refine ⟨_,c,slack (r:=n) (by positivity) (by positivity) g f l
    (by exact_mod_cast h.pos) ?_ y (by exact_mod_cast t)⟩
  exact_mod_cast (Nat.mul_le_mul_left n b).trans r

end
end EpsNets3D.Transversals.Hard.Reduce
