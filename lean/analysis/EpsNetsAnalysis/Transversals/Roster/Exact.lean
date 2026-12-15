module

public import EpsNetsAnalysis.Transversals.Roster.Negative
public import EpsNetsAnalysis.Transversals.Roster.Positive

@[expose] public section

namespace EpsNets3D.Transversals.Roster
noncomputable section
open scoped Classical
open Finset FiniteBallTables

theorem all_pairs (i j : Fin 7) :
    Can (embed ∘ site) i j ↔ (i,j) ∉ univ.image omitted := by
  constructor
  · rintro ⟨B,e⟩ u
    obtain ⟨r,_,a⟩ := mem_image.mp u
    exact impossible r B (by rw [a];exact e)
  intro g
  rcases split i j with p|⟨k,t⟩
  · exact good i j p
  exact (g (mem_image.mpr ⟨k,mem_univ _,t⟩)).elim

theorem site_inj : Function.Injective (embed ∘ site) :=
  fun _ _ h => distinct _ _ (embed_injective h)

/-- 一套固定的二十一个互异站点恰好实现四十五个指定的三点迹。 -/
theorem exact_count :
    ∃ P : Fin 21 → ℝ × ℝ × ℝ, Function.Injective P ∧
      (univ.filter (fun k : Fin 7 × Fin 7 => Can P k.1 k.2)).card = 45 := by
  refine ⟨embed ∘ site,site_inj,?_⟩
  have h : (univ.filter (fun k : Fin 7 × Fin 7 => Can (embed ∘ site) k.1 k.2)) =
      (univ.image omitted)ᶜ := by
    ext k
    simpa using all_pairs k.1 k.2
  rw [h,card_compl,card_image_of_injective _ (show Function.Injective omitted from
    fun _ _ => separate _ _),card_univ]
  simp

end
end EpsNets3D.Transversals.Roster
