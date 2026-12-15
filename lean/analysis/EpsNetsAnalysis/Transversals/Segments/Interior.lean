module

public import EpsNetsAnalysis.Transversals.Polyhedral.Maximal

@[expose] public section

namespace EpsNets3D.Transversals.Segments
noncomputable section
open scoped Classical
open Finset

open Filter Topology Module Polyhedral
variable {E I J K : Type} [AddCommGroup E] [Module ℝ E]
  {x y c : E} {P : I → Form E} {D : J → Form E} {B : K → Form E} {f : Form E}


variable [Fintype I]

def center (P : I → Form E) : Form E :=
  (Fintype.card I : ℝ)⁻¹ • ∑ i,P i

theorem center_eval (P : I → Form E) (x : E) :
    center P x=(Fintype.card I : ℝ)⁻¹ * ∑ i,P i x := by
  simp [center,LinearMap.sum_apply]

theorem center_unit [Nonempty I] (a : UnitAt P c) : center P c=1 := by
  have p : (Fintype.card I:ℝ) ≠ 0 := by positivity
  simp [center_eval,show ∀ i,P i c=1 from a,p]

/-- 满维给出任意线性得分的显式坐标展开。 -/
theorem expansion (a : Full P) :
    ∃ z : I → E,∀ f : Form E,∀ x,f x=∑ i,P i x*f (z i) := by
  let M : E →ₗ[ℝ] (I → ℝ) := LinearMap.pi P
  have k : LinearMap.ker M=⊥ := LinearMap.ker_eq_bot'.mpr
    (fun x e => a x (fun i => congrFun e i))
  obtain ⟨L,g⟩ := M.exists_leftInverse_of_injective k
  refine ⟨fun i => L (Pi.single i 1),fun f x => ?_⟩
  have l : ∑ i,P i x • (Pi.single i 1 : I → ℝ)=M x := by
    funext j
    rw [Finset.sum_apply j univ (fun i => P i x • (Pi.single i 1 : I → ℝ)),Fintype.sum_eq_single j]
    · change _=P j x
      simp
    intro i d
    simp [Pi.single_eq_of_ne (Ne.symm d)]
  have y : L (M x)=x := DFunLike.congr_fun g x
  calc
    f x = f (L (∑ i,P i x • (Pi.single i 1 : I → ℝ))) := by rw [l,y]
    _ = _ := by simp [map_sum]

theorem interior [Nonempty I] [Fintype J] (a : Full P) (D : J → Form E) :
    ∃ t : ℝ,0 < t ∧ ∀ j x,x ≠ 0 → (∀ i,0 ≤ P i x) → 0 < center P x+t*D j x := by
  obtain ⟨z,h⟩ := expansion a
  have v : ∀ᶠ t : ℝ in 𝓝 0,∀ j i,0 < (Fintype.card I : ℝ)⁻¹+t*D j (z i) := by
    refine eventually_all.mpr fun j => eventually_all.mpr fun i => ?_
    have g : ContinuousAt (fun t : ℝ => (Fintype.card I : ℝ)⁻¹+t*D j (z i)) 0 := by fun_prop
    exact continuousAt_const.eventually_lt g
      (show 0 < (Fintype.card I : ℝ)⁻¹+0*D j (z i) by simp;positivity)
  obtain ⟨t,p,q⟩ := (Eventually.and
    (self_mem_nhdsWithin : ∀ᶠ t in 𝓝[>] (0:ℝ),0 < t)
    (v.filter_mono nhdsWithin_le_nhds)).exists
  refine ⟨t,p,fun j x m e => ?_⟩
  have u : ∃ i,0 < P i x := by
    by_contra! b
    exact m (a _ (fun i => le_antisymm (b i) (e i)))
  obtain ⟨i,b⟩ := u
  rw [center_eval,h (D j),mul_sum,mul_sum,← sum_add_distrib]
  have r (l : I) : (Fintype.card I : ℝ)⁻¹*P l x+t*(P l x*D j (z l))=
      P l x*((Fintype.card I : ℝ)⁻¹+t*D j (z l)) := by ring
  simp_rw [r]
  exact sum_pos' (fun l _ => mul_nonneg (e l) (q j l).le) ⟨i,mem_univ _,mul_pos b (q j i)⟩

end
end EpsNets3D.Transversals.Segments
