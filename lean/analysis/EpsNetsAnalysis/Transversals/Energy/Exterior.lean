module

public import EpsNetsAnalysis.Transversals.Energy.Common
public import EpsNetsAnalysis.Transversals.Energy.Increase

@[expose] public section

namespace EpsNets3D.Transversals.Energy
noncomputable section
open scoped Classical
open Finset

open Nav Module
variable {H I J : Type} [NormedAddCommGroup H] [InnerProductSpace ℝ H]
  {A B P : Finset H} {u v q x : H} {R r : ℝ}

variable [FiniteDimensional ℝ H]

open Filter Topology

omit [FiniteDimensional ℝ H] in
theorem strengthen [Fintype I] {p y : I → H} (h : ∀ i j,j ≠ i → edge (p j) (y i)) :
    ∃ r : ℝ, 1 < r ∧ ∀ i j,j ≠ i → r*‖p j‖^2 < 2*inner ℝ (p j) (y i) := by
  have l : ∀ᶠ r : ℝ in 𝓝 1,∀ i j,j ≠ i → r*‖p j‖^2 < 2*inner ℝ (p j) (y i) := by
    apply eventually_all.mpr
    intro i
    apply eventually_all.mpr
    intro j
    by_cases k : j=i
    · simp [k]
    have e : ContinuousAt (fun r : ℝ => r*‖p j‖^2) 1 := by fun_prop
    exact (e.eventually_lt continuousAt_const (by rw [one_mul];exact h i j k)).mono fun _ g _ => g
  have t : ∀ᶠ r : ℝ in 𝓝[>] 1,1 < r := self_mem_nhdsWithin
  exact (t.and (l.filter_mono nhdsWithin_le_nhds)).exists

theorem Common.outside (h : Common P) (d : 2 ≤ finrank ℝ H) (v : ∀ i ∈ P,i ≠ 0) :
    (0:H) ∉ convexHull ℝ (P:Set H) := by
  intro n
  obtain ⟨A,R,s,b,t,e⟩ := max_energy n
  obtain ⟨w,l⟩ := h.balanced s t b d v
  choose y g j using fun i : A => h _ ((erase_subset i.val A).trans s)
    (by have := card_erase_lt_of_mem i.property;omega)
  obtain ⟨r,a,c⟩ := strengthen (p:=((↑) : A → H)) (y:=y)
    fun i k m => j i _ (mem_erase.mpr ⟨fun eq => m (Subtype.ext eq),k.property⟩)
  let B := univ.image y
  obtain ⟨z,u,o,f⟩ := l.improve a c (B:=B) fun i => mem_image_of_mem _ (mem_univ i)
  apply f.not_ge (e B _ _ z u o)
  · exact image_subset_iff.mpr fun i _ => g i
  exact card_image_le.trans (by rw [card_univ,Fintype.card_coe];exact b)

end
end EpsNets3D.Transversals.Energy
