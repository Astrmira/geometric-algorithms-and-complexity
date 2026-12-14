module

public import EpsNetsAnalysis.Transversals.Fusion16.Global
public import EpsNetsAnalysis.Transversals.Embedding16.Encode

@[expose] public section

namespace EpsNets3D.Transversals.Fusion16
noncomputable section
open scoped Classical
open Finset

open Real Shared Nav

variable {I J A B X U V W Y : Type} {n d k m : ℕ} {u : Bool} {a b H F Z : ℝ}

open Embedding16


variable [Fintype Y] (e : Y ↪ Fin d)

def place (x : Y → ℝ) : Space d := WithLp.toLp 2 (allocate e x)

theorem at_place (x : Y → ℝ) (i : Y) : place e x (e i) = x i := by
  change allocate e x (e i) = _
  simp [allocate]

theorem remaining (x : Y → ℝ) (j : Fin d) (h : ¬ ∃ i,e i=j) : place e x j = 0 := by
  change allocate e x j = _
  exact sum_eq_zero fun i _ => ite_eq_right (fun q => h ⟨i,q⟩)

theorem place_injective : Function.Injective (place e) := by
  intro x y h
  ext i
  rw [←at_place e x i,h,at_place]

theorem place_inner (x y : Y → ℝ) : inner ℝ (place e x) (place e y) = dot x y := by
  rw [inner_sum]
  change (∑ i,allocate e x i * place e y i) = _
  simp only [allocate,sum_mul,ite_mul,zero_mul]
  rw [sum_comm]
  simp [at_place,dot]

theorem place_sq (x : Y → ℝ) : ‖place e x‖^2 = dot x x := by
  rw [←real_inner_self_eq_norm_sq,place_inner]

theorem place_dist (x y : Y → ℝ) :
    dist (place e x) (place e y)^2 = dot y y - margin x y := by
  rw [dist_eq_norm,norm_sub_sq_real,place_sq,place_sq,place_inner,margin]
  ring

theorem identical (e' : Y ↪ Fin n) (x y : Y → ℝ) :
    dist (place e x) (place e y) = dist (place e' x) (place e' y) :=
  (sq_eq_sq₀ dist_nonneg dist_nonneg).mp (by rw [place_dist,place_dist])

def short (P : V → Space d) (H : ℝ) :=
  ∀ v i, ∃ z : ℤ,P v i=z ∧ |P v i| ≤ H

theorem short_place (x : V → Y → ℝ) (p : 0 ≤ H)
    (g : ∀ v i, ∃ z : ℤ,x v i=z ∧ |x v i| ≤ H) : short (place e ∘ x) H := by
  intro v j
  rw [Function.comp_apply]
  by_cases c : ∃ i,e i=j
  · obtain ⟨i,rfl⟩ := c
    rw [at_place]
    exact g _ _
  rw [remaining _ _ _ c]
  exact ⟨0,by simp,by simpa⟩

theorem cheap_row [Fintype V] [DecidableEq V] (x : V → Y → ℝ)
    (h : Function.Injective x) (v : V) :
    lp (fromSite (place e ∘ x) v) ≤ kappa (Fintype.card Y) := by
  let f := (Fintype.equivFin Y).toEmbedding
  have a : fromSite (place e ∘ x) v = fromSite (place f ∘ x) v := by
    funext i j
    apply propext
    rw [progresses,progresses]
    simp only [Function.comp_apply,identical e f]
  rw [a]
  exact single_le (shifted ((place_injective f).comp h) v)

end
end EpsNets3D.Transversals.Fusion16
