module

public import EpsNetsAnalysis.Transversals.Lattice.Readout

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open NetGraph Incidence

variable {V E I : Type} [Fintype V] [Fintype E] [Fintype I]
variable {D : Incidence V E} {P : I → ℤ × ℤ}

/-- 几何部分提供局部行读数与清单执行方式，毋须假设局部最优值或切口只有一条边。 -/
structure Placement (D : Incidence V E) (P : I → ℤ × ℤ) where
  distinct : Function.Injective P
  track : E → Track
  k : E → ℕ
  odd : ∀ e, (track e).length = 2*k e + 1
  ports : V → Signal E → Finset ℕ
  uses : ∀ v b, (∀ j ∈ Chart.coreH.ports, j ∈ ports v b) ↔ D.active b v
  read : ∀ G, good (distP P) G → ∃ (b : Signal E) (p : V → ℝ) (q : E → ℝ),
    (∀ v, Chart.hubRead (ports v b) (p v)) ∧
    (∀ e, (track e).wireRead (b e false) (b e true) (q e)) ∧
    (cost (forced (distP P)) : ℝ) + (∑ v, p v) + (∑ e, q e) ≤ cost G
  write : ∀ (b : Signal E) (p : V → ℕ) (q : E → ℕ),
    (∀ v, Chart.coreH.Plan (ports v b) (p v)) →
    (∀ e, (track e).via (b e false) (b e true) (q e)) →
    ∃ G, good (distP P) G ∧ cost G ≤ cost (forced (distP P)) + (∑ v, p v) + (∑ e, q e)

namespace Placement

variable (A : Placement D P)

/-- 从各列的半价分摊导出原有的双向费用接口。上界只需执行证书指定的方案。 -/
def assemble : Assembly D P where
  distinct := A.distinct
  C := 23
  positive := by decide
  k := A.k
  hub v b n := n = 23 - if D.active b v then 1 else 0
  wire e a b n := n = A.k e + 1 + if a = true ∧ b = true then 1 else 0
  hub_eq := by
    intro v b b' h1 h2
    have h : D.active b v ↔ D.active b' v := by
      unfold active
      constructor
      · rintro ⟨x,y⟩
        exact ⟨fun e q => (h1 e q).symm.trans (x e q),
          fun e q => (h2 e q).symm.trans (y e q)⟩
      · rintro ⟨x,y⟩
        exact ⟨fun e q => (h1 e q).trans (x e q), fun e q => (h2 e q).trans (y e q)⟩
    simp only [h]
  hub_min := fun _ _ => ⟨rfl, fun _ h => le_of_eq (Eq.symm h)⟩
  wire_min := fun _ _ _ => ⟨rfl, fun _ h => le_of_eq (Eq.symm h)⟩
  unpack := by
    intro G hg
    obtain ⟨b,p,q,hp,hq,ineq⟩ := A.read G hg
    let u (v : V) : ℕ := 23 - if D.active b v then 1 else 0
    let w (e : E) : ℕ := A.k e + 1 + if b e false = true ∧ b e true = true then 1 else 0
    have hu (v : V) : (u v : ℝ) ≤ p v := by
      have h := Chart.hub_lower (hp v)
      simpa only [A.uses, u] using h
    have hw (e : E) : (w e : ℝ) ≤ q e := Track.lower_odd (A.odd e) (hq e)
    refine ⟨b,u,w,fun _ => rfl,fun _ => rfl,?_⟩
    have h := (add_le_add (add_le_add le_rfl (sum_le_sum fun v _ => hu v))
      (sum_le_sum fun e _ => hw e)).trans ineq
    exact_mod_cast h
  pack := by
    intro b p q hp hq
    apply A.write b p q
    · intro v
      rw [hp v]
      simpa only [A.uses] using Chart.hub_upper (A.ports v b)
    · intro e
      rw [hq e]
      exact Track.realize_odd (A.odd e) _ _

theorem budget {k : ℕ} (h : k ≤ Fintype.card V) :
    IndependentYes D k ↔ UndirectedYes (distP P)
      (cost (forced (distP P)) + Fintype.card V * 23 + (∑ e, (A.k e+1)) - k) :=
  A.assemble.decision h

theorem exact_cost :
    ∃ (S : Finset V) (G : Graph I),
      D.independent S ∧ (∀ T, D.independent T → T.card ≤ S.card) ∧
      good (distP P) G ∧ (∀ H, good (distP P) H → cost G ≤ cost H) ∧
      cost G + S.card =
        cost (forced (distP P)) + Fintype.card V * 23 + ∑ e, (A.k e+1) :=
  A.assemble.optimum

end Placement

end
end EpsNets3D.Transversals.Lattice
