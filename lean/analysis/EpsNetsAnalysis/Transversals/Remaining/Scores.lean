module

public import EpsNetsAnalysis.Transversals.Remaining.LineHelly

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Filter Topology Diagram
open scoped Classical
noncomputable section

variable {I J : Type} [Fintype I] [Fintype J]

def realizes (T : J → Finset I) (h : I → ℝ) (z : I → J → ℝ) :=
  ∀ i j, if i ∈ T j then h i < z i j else z i j < h i

def affine (X Y : I → ℝ) (p q c : J → ℝ) :=
  fun i j => p j * X i + q j * Y i + c j

theorem generic (a b : J → ℝ) (inj : Function.Injective b) :
    ∀ᶠ t in 𝓝[>] (0:ℝ), Function.Injective (fun j => a j + t * b j) := by
  suffices ∀ᶠ t in 𝓝[>] (0:ℝ), ∀ i j, i ≠ j → a i + t*b i ≠ a j + t*b j by
    exact this.mono fun _ h i j e => Classical.byContradiction fun n => h _ _ n e
  simp only [eventually_all]
  intro i j n
  by_cases e : a i = a j
  · filter_upwards [eventually_mem_nhdsWithin] with t ht
    rw [e]
    exact fun he => n (inj (mul_left_cancel₀ (ne_of_gt (show 0 < t from ht)) (add_left_cancel he)))
  · have c : ContinuousAt (fun t : ℝ => a i + t*b i - (a j + t*b j)) 0 := by fun_prop
    have r := c.eventually_ne (y := 0) (by simpa using sub_ne_zero.mpr e)
    filter_upwards [r.filter_mono nhdsWithin_le_nhds] with t ht
    exact fun h => ht (sub_eq_zero.mpr h)

theorem stable {T : J → Finset I} {h : I → ℝ} {f : ℝ → I → J → ℝ}
    (a : realizes T h (f 0)) (c : ∀ i j, ContinuousAt (fun t => f t i j) 0) :
    ∀ᶠ t in 𝓝[>] (0:ℝ), realizes T h (f t) := by
  apply Filter.Eventually.filter_mono nhdsWithin_le_nhds
  unfold realizes
  rw [eventually_all]
  intro i
  rw [eventually_all]
  intro j
  have v := a i j
  by_cases g : i ∈ T j
  · simp only [g,↓reduceIte] at v ⊢
    exact continuousAt_const.eventually_lt (c i j) v
  · simp only [g,↓reduceIte] at v ⊢
    exact (c i j).eventually_lt continuousAt_const v

-- 两次有限扰动分别区分横向斜率与每个站点的得分，保持所有严格符号。
theorem perturb {T : J → Finset I} {X Y h : I → ℝ} {p q c : J → ℝ}
    (a : realizes T h (affine X Y p q c)) :
    ∃ D : Frame J, realizes T h (fun i j => D.score j (X i) (Y i)) ∧
      ∀ i, Function.Injective (fun j => D.score j (X i) (Y i)) := by
  let b : J → ℝ := fun j => ((Fintype.equivFin J j).val : ℝ)
  have ib : Function.Injective b := by
    intro i j eq
    apply (Fintype.equivFin J).injective
    apply Fin.ext
    unfold b at eq
    exact_mod_cast eq
  let f (t : ℝ) := affine X Y (fun j => p j+t*b j) q c
  have f0 : realizes T h (f 0) := by simpa [f] using a
  obtain ⟨t,hf,ip⟩ := ((stable f0 (by intros; unfold f affine; fun_prop)).and (generic p b ib)).exists
  let P := fun j => p j+t*b j
  let g (s : ℝ) := affine X Y P q (fun j => c j+s*b j)
  have g0 : realizes T h (g 0) := by simpa [g,P,f] using hf
  have ig : ∀ᶠ s in 𝓝[>] (0:ℝ), ∀ i, Function.Injective (g s i) := by
    rw [eventually_all]
    intro i
    simpa only [Function.Injective,g,affine,← add_assoc] using generic (affine X Y P q c i) b ib
  obtain ⟨s,hg,unique⟩ := ((stable g0 (by intros; unfold g affine; fun_prop)).and ig).exists
  exact ⟨⟨P,q,fun j => c j+s*b j,ip⟩,hg,unique⟩

end
end EpsNets3D.Transversals.Ratios
