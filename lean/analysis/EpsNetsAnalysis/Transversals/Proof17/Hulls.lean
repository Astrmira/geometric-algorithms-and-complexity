module

public import EpsNetsAnalysis.Transversals.Proof17.Pole

@[expose] public section
namespace EpsNets3D.Transversals.Records.Atlas
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {i j k : A}

theorem whole (pl : Plane4) (g : General v univ) (e : points v univ = univ) :
    ∃ c, Paint v univ c := by
  by_cases h : Fintype.card A ≤ 4
  · let f := (Fintype.equivFin A).toEmbedding.trans (Fin.castLEEmb h)
    exact ⟨f,fun i _ j _ n _ b => n (f.injective b).symm⟩
  obtain ⟨a,u,d⟩ := choose_pole g e (by omega)
  obtain ⟨z,b⟩ := frame u
  let w := fun i => (LinearMap.applyₗ (R:=ℝ) (M₂:=ℝ) (v i)).comp z.toLinearMap
  have r : ∀ i j, ∃ k, k ≠ i ∧ k ≠ j ∧ w i north ≤ w k north := by
    change ∀ i j, ∃ k, k ≠ i ∧ k ≠ j ∧ z north (v i) ≤ z north (v k)
    rw [b]
    exact d
  have t (i : A) : (region w i).Nonempty := by
    obtain ⟨s,j⟩ := (mem_filter.mp (show i ∈ points v univ by rw [e];simp)).2
    obtain ⟨x,rfl⟩ := z.surjective s
    exact ⟨x,fun k m => j k (mem_univ k) m⟩
  obtain ⟨c,m⟩ := color pl w r t
  refine ⟨c,fun i ti j tj n l => ?_⟩
  obtain ⟨s,w,f⟩ := (edge_iff e ti tj n).mp l
  obtain ⟨x,rfl⟩ := z.surjective s
  exact (m i j n x w (fun k => f k (mem_univ _))).symm

omit [DecidableEq A] in
theorem paint (pl : Plane4) (g : General v univ) {V : Finset A} (e : points v V = V) :
    ∃ c, Paint v V c := by
  let w := v ∘ (Subtype.val : V → A)
  have g' : General w univ := general_tuple g Subtype.val_injective
  have e' : points w univ = univ := by
    refine eq_univ_of_forall fun i => ?_
    obtain ⟨a,b⟩ := (mem_filter.mp (show i.val ∈ points v V by rw [e];exact i.property)).2
    exact mem_filter.mpr ⟨mem_univ _,a,fun j _ n => b j.val j.property (mt Subtype.ext n)⟩
  obtain ⟨c,t⟩ := whole pl g' e'
  refine ⟨fun i => if u : i ∈ V then c ⟨i,u⟩ else 0,fun i l j r n y => ?_⟩
  simp only [dite_eq_left l,dite_eq_left r]
  obtain ⟨a,h⟩ := y
  exact t _ (mem_univ _) _ (mem_univ _) (fun q => n (congrArg Subtype.val q))
    ⟨a,fun k _ o p => h k.val k.property (fun e => o (Subtype.ext e)) (fun e => p (Subtype.ext e))⟩

omit [DecidableEq A] in
theorem prune {J : Type} {R : A → J → Prop} (pl : Plane4) (g : General v univ)
    (s : SeenBy R v) {V : Finset A} (e : points v V = V) : Prune R V := by
  obtain ⟨c,u⟩ := paint pl g e
  exact (u.mixed s (general_injective g)).prune

end
end EpsNets3D.Transversals.Records.Atlas
