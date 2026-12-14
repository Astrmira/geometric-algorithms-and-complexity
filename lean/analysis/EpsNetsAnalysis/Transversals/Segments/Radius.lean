module

public import EpsNetsAnalysis.Transversals.Segments.Weights

@[expose] public section

namespace EpsNets3D.Transversals.Segments
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module Polyhedral
variable {E I J K : Type} [AddCommGroup E] [Module ℝ E]
  {x y c : E} {P : I → Form E} {D : J → Form E} {B : K → Form E} {f : Form E}

variable [Fintype I] [Fintype J] [Fintype K] {C : Form E} {t R : ℝ}


def Outruns (P : I → Form E) (U : J → Form E) (j : J) :=
  ∃ x,(∀ k,k ≠ j → U j x < U k x) ∧ ∀ i,U j x < P i x

theorem extremes (P : I → Form E) (C : Form E) (D : J → Form E)
    (b : ∃ k,B k ≠ 0) (p : 0 < t) :
    ∀ᶠ R in atTop,∀ m : Label D B,Outruns P (aux C t R) m := by
  refine eventually_all.mpr fun m => ?_
  obtain ⟨x,g,e⟩ := marked m
  obtain ⟨k,a⟩ := b
  have u : ¬Small B x := fun z => g (Sum.inr k) a (z k)
  have h : ∀ᶠ R in atTop,∀ i,low C (weights J K t R) (dirs D B) x < P i x :=
    eventually_all.mpr (fun i => eventually_low C D t (P i x) u)
  have r : Stable (dirs D B) m x := fun j _ => e j
  filter_upwards [eventually_gt_atTop 0,h] with R q l
  have w := weight_pos J K p q
  exact ⟨x,fun _ d => unique_vertex w g r d,fun i => ((min_eq w).mpr r).trans_lt (l i)⟩

omit [Fintype I] in
theorem positive_multiple {s : Finset I} (a : Full P) (p : Wall P s x) (q : Wall P s y) :
    ∃ r : ℝ,0 < r ∧ x=r • y := by
  obtain ⟨i,e⟩ := (proper_iff a p.toTouch).mp p.proper
  obtain ⟨r,w⟩ := q.rigid _ (fun _ t => p.zero t)
  have d := p.strict e
  rw [w,map_smul,smul_eq_mul] at d
  exact ⟨r,pos_of_mul_pos_left d (q.nonneg i),w⟩

/-- 每个原标号刻面的法向量只差正倍数。逐面取阈值后，所有带额外分量的旧刻面都被切掉。 -/
theorem block_old (D : J → Form E) (B : K → Form E) (C : Form E)
    (p : 0 < t) (a : Full P) :
    ∀ᶠ R in atTop,∀ (s : Finset I) (x : E),Wall P s x →
      (∀ m : Label D B,0 ≤ aux C t R m x) → Small B x := by
  refine eventually_all.mpr fun s => ?_
  by_cases e : ∃ y,Wall P s y ∧ ¬Small B y
  · obtain ⟨y,h,n⟩ := e
    obtain ⟨m,b⟩ := realize (dirs D B) y
    filter_upwards [eventually_gt_atTop 0,eventually_low C D t 0 n] with R q k
    intro x w g
    obtain ⟨r,z,f⟩ := positive_multiple a w h
    have j : aux C t R m y < 0 := ((min_eq (weight_pos J K p q)).mpr b).trans_lt k
    have u := g m
    rw [f,map_smul,smul_eq_mul] at u
    exact False.elim ((mul_neg_of_pos_of_neg z j).not_ge u)
  exact Eventually.of_forall (fun _ x w _ => Classical.byContradiction fun z => e ⟨x,w,z⟩)

end
end EpsNets3D.Transversals.Segments
