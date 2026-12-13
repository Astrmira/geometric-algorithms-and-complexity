module

public import EpsNetsAnalysis.Transversals.Clones.Strict
public import EpsNetsAnalysis.Transversals.Clones.First
public import EpsNetsAnalysis.Transversals.Clones.Semidefinite

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

variable {x y z ρ : ℝ}
open Filter Topology

def RationalPoints {D : Type} (x : D → Space 2) :=
  ∀ i j, ∃ q : ℚ, (q:ℝ) = x i j

structure Ribbon (ρ : ℝ) (x : V I → Space 2) : Prop where
  valid : Valid x
  inj : Function.Injective x
  exact : RationalPoints x
  radius : Annulus ρ x
  strict : StrictTable x

omit [Fintype I] in
theorem StrictTable.valid {x : V I → Space 2} (h : StrictTable x) : Valid x := by
  intro i e
  have g : Eucl x i i := by
    rw [h.eq]
    rcases i with ⟨b,j⟩
    cases b <;> simp [Table]
  rw [Eucl,edge_iff,e,dist_self] at g
  exact lt_irrefl _ g

theorem ribbon (r : 1 < ρ) (n : ℕ) :
    ∃ x : V (Fin n) → Space 2, Ribbon ρ x := by
  obtain ⟨f,e,g⟩ := usable r n
  obtain ⟨d,_,_,t,b⟩ := scale e g r
  exact ⟨_,t.valid,table_inj t.eq,numeric f d,b,t⟩

theorem exact_costs {u : V I → Space 2} (g : Ribbon ρ u)
    (e : m = Fintype.card I) (l : 2 ≤ m) :
    opt (Eucl u) = 2 ∧ lp (Eucl u) = (m+1)/m ∧
      sa (Eucl u) = value m ∧ sdp (Eucl u) = value m := by
  rw [g.strict.eq]
  have k : 2 ≤ Fintype.card I := by rw [e] at l;exact_mod_cast l
  exact ⟨integral k,fractional e l,sharp e l⟩

/-- 原始的两组共 2n 个变量，在任意窄正宽圆环内均能严格实现。 -/
theorem thin_annulus (r : 1 < ρ) {n : ℕ} (l : 2 ≤ n) :
    ∃ x : V (Fin n) → Space 2, Ribbon ρ x ∧
      opt (Eucl x) = 2 ∧ lp (Eucl x) = ((n:ℝ)+1)/n ∧
      sa (Eucl x) = value n ∧ sdp (Eucl x) = value n := by
  obtain ⟨x,g⟩ := ribbon r n
  exact ⟨x,g,exact_costs g (by rw [Fintype.card_fin]) (by exact_mod_cast l)⟩

theorem six_site (r : 1 < ρ) :
    ∃ x : V (Fin 3) → Space 2, Ribbon ρ x ∧
      opt (Eucl x) = 2 ∧ lp (Eucl x) = 4/3 ∧ sa (Eucl x) = 42/25 ∧
      sdp (Eucl x) = 42/25 ∧ sdp (Eucl x) < 12/7 := by
  obtain ⟨x,g,t,z,v,w⟩ := thin_annulus r (n:=3) (by decide)
  refine ⟨x,g,t,?_⟩
  rw [z,v,w,value,denom]
  norm_num

end
end EpsNets3D.Transversals.Clone
