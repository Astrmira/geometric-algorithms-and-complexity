module

public import EpsNetsAnalysis.Transversals.Remaining.DrawProfile

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Nav Filter Topology
variable {A : Type} {U : Finset A} {K : Submodule ℝ Score} {w : A → Score →ₗ[ℝ] ℝ}
  {x y : Score}

def Clear (w : A → Score →ₗ[ℝ] ℝ) (U : Finset A) (x : Score) :=
  ∀ i ∈ U, w i x ≠ 0

theorem clears (K : Submodule ℝ Score) (U : Finset A) (w : A → Score →ₗ[ℝ] ℝ)
    (m : ∀ i ∈ U, ∃ a ∈ K, w i a ≠ 0) : ∃ a ∈ K, Clear w U a := by
  induction U using Finset.induction_on with
  | empty => exact ⟨0,K.zero_mem,by simp [Clear]⟩
  | @insert i U e ih =>
    obtain ⟨a,p,l⟩ := ih (fun j h => m j (mem_insert_of_mem h))
    by_cases z : w i a = 0
    · obtain ⟨b,q,h⟩ := m i (mem_insert_self ..)
      have event : ∀ᶠ r : ℝ in 𝓝 0, Clear w U (a+r • b) := by
        refine (eventually_all_finset U).mpr fun j t => ?_
        have c : Continuous (fun r : ℝ => w j a + r*w j b) := by fun_prop
        have g : (fun r : ℝ => w j a + r*w j b) 0 ≠ 0 := by simpa using l j t
        simpa only [map_add,map_smul,smul_eq_mul] using c.continuousAt.eventually_ne g
      obtain ⟨r,H,o⟩ := ((event.filter_mono (nhdsWithin_le_nhds (s:=Set.Ioi 0))).and
        (show ∀ᶠ r : ℝ in 𝓝[>] 0, 0 < r from self_mem_nhdsWithin)).exists
      refine ⟨_,K.add_mem p (K.smul_mem r q),fun j t => ?_⟩
      rcases mem_insert.mp t with rfl|u
      · simp [z,h,o.ne']
      exact H j u
    exact ⟨a,p,fun j t => (mem_insert.mp t).elim (by rintro rfl;exact z) (l j)⟩

def Det (w : A → Score →ₗ[ℝ] ℝ) (a : Score) (i j : A) :=
  (w i a) • w j - (w j a) • w i

def Crossable (K : Submodule ℝ Score) (w : A → Score →ₗ[ℝ] ℝ) (U : Finset A) :=
  ∀ i ∈ U, ∀ j ∈ U, i ≠ j → ∃ c ∈ K, w i c = 0 ∧ w j c ≠ 0

theorem Crossable.center (g : Crossable K w U) (a : Clear w U x) (b : Clear w U y) :
    ∃ c ∈ K, ∀ i ∈ U, ∀ j ∈ U, i ≠ j → Det w x i j c ≠ 0 ∧ Det w y i j c ≠ 0 := by
  let V := ({x,y} : Finset Score) ×ˢ (U ×ˢ U).filter (fun z => z.1 ≠ z.2)
  let F (d : Score × A × A) := Det w d.1 d.2.1 d.2.2
  have e (d) (t : d ∈ V) : ∃ z ∈ K, F d z ≠ 0 := by
    rcases d with ⟨u,i,j⟩
    obtain ⟨v,f⟩ := mem_product.mp t
    obtain ⟨e,r⟩ := mem_filter.mp f
    obtain ⟨l,k⟩ := mem_product.mp e
    obtain ⟨c,h,n,p⟩ := g i l j k r
    have q : w i u ≠ 0 := by
      change u ∈ ({x,y} : Finset Score) at v
      rcases mem_insert.mp v with z|z
      · exact z ▸ a i l
      · exact (mem_singleton.mp z) ▸ b i l
    exact ⟨c,h,by simp [F,Det,n,p,q]⟩
  obtain ⟨c,h,l⟩ := clears K V F e
  refine ⟨c,h,fun i m j k q => ?_⟩
  have d : (i,j) ∈ (U ×ˢ U).filter (fun z => z.1 ≠ z.2) :=
    mem_filter.mpr ⟨mem_product.mpr ⟨m,k⟩,q⟩
  exact ⟨l (x,i,j) (mem_product.mpr ⟨mem_insert_self ..,d⟩),
    l (y,i,j) (mem_product.mpr ⟨mem_insert_of_mem (mem_singleton_self _),d⟩)⟩

end
end EpsNets3D.Transversals.Records
