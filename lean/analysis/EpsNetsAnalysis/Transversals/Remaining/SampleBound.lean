module

public import EpsNetsAnalysis.Transversals.Remaining.EntropyLower

@[expose] public section
namespace EpsNets3D.Transversals.GridEntropy
open Finset Real Shallow Prob Ratios
open scoped Classical
noncomputable section

variable {d h : ℕ} {r D k : ℝ} {I : Type} [Fintype I]

def shrink (h : ℕ) (x : Point d) : Point d := fun i => x i/2^h

theorem grow (h : ℕ) (x : Point d) : dilate h (shrink h x) = x := by
  funext i; unfold dilate shrink; field_simp

def histogram (h : ℕ) (P : Finset (Point d)) (w : Cube d h) :=
  ((P.filter fun x => cell h (dilate h x) = w).card:ℝ)/P.card

def openBalls (z : Point d × {ρ : ℝ // 0 < ρ}) (p : Point d) :=
  sqdist p z.1 < z.2.val

theorem image_cells [Nonempty I] {x : I → Point d} (inj : Function.Injective x) :
    histogram h (univ.image (shrink h ∘ x)) =
      (pushed (equidistributed I) (cell h ∘ x)).mass := by
  have t : Function.Injective (shrink (d:=d) h) :=
    Function.LeftInverse.injective (grow h)
  funext w
  rw [uniform_cell_mass,histogram,card_image_of_injective _ (t.comp inj),card_univ]
  have e : (univ.image (shrink h ∘ x)).filter (fun y => cell h (dilate h y) = w) =
      (univ.filter fun i => cell h (x i) = w).image (shrink h ∘ x) := by
    rw [filter_image]
    simp [Function.comp_def,grow]
  rw [e,card_image_of_injective _ (t.comp inj)]
  congr 3
  ext; simp

theorem image_hits {x : I → Point d} (inj : Function.Injective x)
    {U : Finset (Point d)} (_net : StrongNetAtLeast openBalls (1/r)
      (univ.image (shrink h ∘ x)) U) :
    k ≤ (univ.filter fun i => shrink h (x i) ∈ U).card → k ≤ U.card := by
  have t : Function.Injective (shrink (d:=d) h) :=
    Function.LeftInverse.injective (grow h)
  have e : (univ.filter fun i => shrink h (x i) ∈ U).image (shrink h ∘ x) ⊆ U := by
    intro p m
    obtain ⟨i,l,rfl⟩ := mem_image.mp m
    exact (mem_filter.mp l).2
  have b := card_le_card e
  rw [card_image_of_injective _ (t.comp inj)] at b
  exact fun a => a.trans (Nat.cast_le.mpr b)

theorem image_cover {x : I → Point d} (inj : Function.Injective x)
    {U : Finset (Point d)} (net : StrongNetAtLeast openBalls (1/r)
      (univ.image (shrink h ∘ x)) U) :
    UniformHits x r (univ.filter fun i => shrink h (x i) ∈ U) := by
  intro c ρ hp test
  have t : Function.Injective (shrink (d:=d) h) :=
    Function.LeftInverse.injective (grow h)
  let ball : Point d × {ρ : ℝ // 0 < ρ} := (shrink h c,⟨ρ/(2^h:ℝ)^2,by positivity⟩)
  have e (i) : openBalls ball (shrink h (x i)) ↔ sqdist (x i) c < ρ := by
    change sqdist _ _ < ρ/(2^h:ℝ)^2 ↔ _
    rw [lt_div_iff₀ (by positivity),mul_comm,← dilate_sq,grow,grow]
  have a : 1/r * (univ.image (shrink h ∘ x)).card ≤
      ((univ.image (shrink h ∘ x)).filter (openBalls ball)).card := by
    rw [filter_image,card_image_of_injective _ (t.comp inj),card_image_of_injective _ (t.comp inj),
      card_univ,one_div,inv_mul_eq_div]
    exact test.trans (Nat.cast_le.mpr (card_le_card fun i m =>
      mem_filter.mpr ⟨mem_univ _,(e _).mpr (mem_filter.mp m).2⟩))
  obtain ⟨p,m,l⟩ := net.2 ball a
  obtain ⟨i,_,rfl⟩ := mem_image.mp (net.1 m)
  exact ⟨i,mem_filter.mpr ⟨mem_univ _,m⟩,(e i).mp l⟩

theorem sharp_samples (dp : 3 ≤ d) (hr : 1 ≤ r)
    (p : 0 ≤ D) (u : D ≤ log (Fintype.card (Cube d (heightFor d r)))) :
    ∃ P : Finset (Point d), P.Nonempty ∧ (∀ x ∈ P, ∀ i, 0 ≤ x i ∧ x i ≤ 1) ∧
      entropy (histogram (heightFor d r) P) ≤ D ∧
      ∀ U, StrongNetAtLeast openBalls (1/r) P U → r*(1+D)/loss d ≤ U.card := by
  obtain ⟨I,fi,ni,x,inj,g,e,l⟩ := unit_cube_lower dp hr p u
  refine ⟨univ.image (shrink (heightFor d r) ∘ x),univ_nonempty.image _,?_,?_,?_⟩
  · intro y m
    obtain ⟨i,_,rfl⟩ := mem_image.mp m
    intro j
    exact ⟨div_nonneg (g i j).1 (by positivity),div_le_one_of_le₀ (g i j).2 (by positivity)⟩
  · rwa [image_cells inj]
  · exact fun U h => image_hits inj h (l _ (image_cover inj h))

end
end EpsNets3D.Transversals.GridEntropy
