module

public import EpsNetsAnalysis.Transversals.Fusion16.Axis

@[expose] public section

namespace EpsNets3D.Transversals.Fusion16
noncomputable section
open scoped Classical
open Finset

open Real Shared Nav

variable {I J A B X U V W Y : Type} {n d k m : ℕ} {u : Bool} {a b H F Z : ℝ}

open Embedding16


variable [Fintype Y] {R S : X → X → Prop} (E : Join X U V) (T : Encoded R S Y H)
  (L : Shell U n) (e : Y ⊕ Fin 3 ↪ Fin d)


theorem nearby (v i j : V) : closer (mapSites E T L e) v i j ↔
    margin (bundle E T L v) (bundle E T L j) < margin (bundle E T L i) (bundle E T L j) := by
  rw [closer,←sq_lt_sq₀ dist_nonneg dist_nonneg,mapSites]
  simp only [Function.comp_apply,place_dist,sub_lt_sub_iff_left]

theorem old_score (i j : X) : margin (bundle E T L (old E i)) (bundle E T L (old E j)) =
    (6*(n:ℝ))^2 * margin (T.position i) (T.position j) := by
  rw [bundle_old,bundle_old,margin_pair,margin,margin,margin,dot_scale_left,dot_scale_left,
    dot_scale_right,dot_scale_right,zero_left]
  ring

theorem fresh_score (u : U) (j : X) :
    margin (bundle E T L (fresh E u)) (bundle E T L (old E j)) = -L.radiusSq := by
  rw [bundle_new,bundle_old,margin_pair,margin,margin,zero_left,zero_left,zero_right,L.same]
  ring

theorem reproduce : Copy E (mapSites E T L e) R S := by
  have p := L.below.trans L.above
  constructor
  · intro u i j h
    rw [nearby,fresh_score,old_score]
    linarith only [L.below,p,mul_le_mul_of_nonneg_left (T.proof.accepted i j h) p.le]
  intro u v j h
  rw [nearby,fresh_score] at h
  obtain ⟨i,rfl⟩ := E.surjective v
  rcases i with i|i
  · refine ⟨i,rfl,?_⟩
    rw [show E (.inl i)=old E i from rfl,old_score] at h
    by_contra c
    linarith only [L.above,h,mul_le_mul_of_nonneg_left (T.proof.rejected i j c) p.le]
  rw [show E (.inr i)=fresh E i from rfl,fresh_score] at h
  exact (lt_irrefl _ h).elim

theorem extra [Fintype U] (v : U) :
    lp (fromSite (mapSites E T L e ∘ fresh E) v) ≤ kappa 3 := by
  let f : Fin 3 ↪ Fin 3 := Function.Embedding.refl _
  have a (i j : U) :
      dist (mapSites E T L e (fresh E i)) (mapSites E T L e (fresh E j)) =
        dist (place f (L.site i)) (place f (L.site j)) := by
    apply (sq_eq_sq₀ dist_nonneg dist_nonneg).mp
    simp only [mapSites,Function.comp_apply,bundle_new,place_dist,dot_pair,zero_left,margin,zero_add]
  have b : fromSite (mapSites E T L e ∘ fresh E) v =
      fromSite (place f ∘ L.site) v := by
    funext i j
    apply propext
    rw [progresses,progresses]
    simp only [Function.comp_apply,a]
  rw [b]
  exact single_le (shifted ((place_injective f).comp L.injective) v)

end
end EpsNets3D.Transversals.Fusion16
