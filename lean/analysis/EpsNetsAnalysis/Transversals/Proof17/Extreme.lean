module

public import EpsNetsAnalysis.Transversals.Proof17.CopiesCurve

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Prob Terminal MeasureTheory
variable {I J : Type} [Fintype I]
  {R : I → J → Prop} {p : Law I} {v : I → Space 3} {V : Finset I} {μ : Measure ℝ}
  {q : ℝ} {f : ℝ → ℝ} {t m n : ℕ}

theorem single (h : points v univ = univ) (i : I) :
    ∃ (a : Score) (t : ℝ), ∀ j, j = i ↔ t < a (v j) := by
  obtain ⟨a,_,k⟩ := normal h i
  have e : ∀ᶠ t : ℝ in 𝓝[<] (a (v i)), ∀ j, j ≠ i → a (v j) < t := by
    refine eventually_all.mpr fun j => ?_
    by_cases g : j = i
    · exact Eventually.of_forall (fun _ e => (e g).elim)
    exact ((lt_mem_nhds (k j g) : ∀ᶠ t in 𝓝 (a (v i)), a (v j) < t).filter_mono
      nhdsWithin_le_nhds).mono fun _ h _ => h
  obtain ⟨t,b,y⟩ := (e.and (show ∀ᶠ t : ℝ in 𝓝[<] (a (v i)), t < a (v i) from
    self_mem_nhdsWithin)).exists
  exact ⟨a,t,fun j => ⟨fun d => d.symm ▸ y,fun p =>
    by_contra (fun d => p.not_gt (b j d))⟩⟩

theorem general_extreme [Fintype J] (r : SeenBy R v) (h : points v univ = univ) :
    ∃ w, (SeenBy R w ∧ Function.Injective w) ∧ General w univ ∧ points w univ = univ := by
  let S (i : I) := Sum.elim (R i) (fun j => i = j)
  have t : SeenBy S v := by
    rintro (j|i)
    · exact r j
    exact single h i
  choose a b e using t
  obtain ⟨w,u,g,z⟩ := strict_tests v (fun j x => a j x) b
    (fun j => (a j).continuous_of_finiteDimensional)
  have test (j i) : (S i j → u j < a j (w i)) ∧ (¬ S i j → a j (w i) < u j) := by
    rw [e j i]
    exact z _ _
  refine ⟨w,⟨fun j => ⟨a (.inl j),u (.inl j),fun i =>
    ⟨(test (.inl j) i).1,fun y => by_contra (fun n => y.not_gt ((test (.inl j) i).2 n))⟩⟩,
    general_injective g⟩,g,?_⟩
  refine eq_univ_of_forall fun i => mem_filter.mpr ⟨mem_univ _,a (.inr i),fun j _ n => ?_⟩
  exact ((test (.inr i) j).2 n).trans ((test (.inr i) i).1 rfl)

theorem cloud [Fintype J] (h : ConvexTable R) :
    ∃ w : Cloud I, Fits R w ∧ Regular w ∧ ∀ n, points (w n) univ = univ := by
  obtain ⟨v,s,t⟩ := h
  choose x d e using separate_copies s t
  choose w r m p using fun n => general_extreme (d n) (e n)
  exact ⟨w,r,m,p⟩

end
end EpsNets3D.Transversals.Records.Large
