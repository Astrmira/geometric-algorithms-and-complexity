module

public import EpsNetsAnalysis.Transversals.Remaining.KissBound

@[expose] public section
namespace EpsNets3D.Transversals.Kissing
open Finset Nav
open scoped Classical
noncomputable section

def raw : Fin 12 → Fin 3 → ℤ := ![
  ![1,1,0], ![1,-1,0], ![-1,1,0], ![-1,-1,0],
  ![1,0,1], ![1,0,-1], ![-1,0,1], ![-1,0,-1],
  ![0,1,1], ![0,1,-1], ![0,-1,1], ![0,-1,-1]]

def prod (i j : Fin 12) := raw i 0*raw j 0+raw i 1*raw j 1+raw i 2*raw j 2

theorem table : (∀ i, prod i i = 2) ∧ (∀ i j, i ≠ j → prod i j ≤ 1) := by
  decide +kernel

def point (i : Fin 12) : Space 3 := WithLp.toLp 2 fun j => (raw i j:ℝ)/Real.sqrt 2

theorem point_prod (i j : Fin 12) : inner ℝ (point i) (point j) = (prod i j:ℝ)/2 := by
  rw [Nav.inner_sum,Fin.sum_univ_three]
  simp only [point,WithLp.ofLp_toLp,prod,Int.cast_add,Int.cast_mul]
  have h : 0 < Real.sqrt 2 := by positivity
  field_simp
  rw [Real.sq_sqrt (by norm_num)]
  ring

theorem point_unit (i : Fin 12) : ‖point i‖ = 1 := by
  have h := point_prod i i
  rw [real_inner_self_eq_norm_sq,table.1 i] at h
  norm_num at h
  exact h.resolve_right (by linarith [norm_nonneg (point i)])

theorem point_apart {i j : Fin 12} (e : i ≠ j) : 1 ≤ dist (point i) (point j) := by
  have h := norm_sub_sq_real (point i) (point j)
  rw [point_unit,point_unit,point_prod] at h
  have a : (prod i j:ℝ) ≤ 1 := by exact_mod_cast table.2 _ _ e
  rw [dist_eq_norm]
  nlinarith [norm_nonneg (point i-point j)]

def numbers := {k : ℕ | ∃ S : Finset (Space 3), S.card = k ∧
  (∀ x ∈ S, ‖x‖ = 1) ∧ (∀ x ∈ S, ∀ y ∈ S, x ≠ y → 1 ≤ dist x y)}

theorem exact_number : IsGreatest numbers 12 := by
  refine ⟨⟨univ.image point,?_,?_,?_⟩,?_⟩
  · have hi : Function.Injective point := by
      intro i j eq
      by_contra e
      have h := point_apart e
      rw [eq,dist_self] at h
      norm_num at h
    simp [card_image_of_injective _ hi]
  · intro x hx
    obtain ⟨i,_,rfl⟩ := mem_image.mp hx
    exact point_unit i
  · intro x hx y hy e
    obtain ⟨i,_,rfl⟩ := mem_image.mp hx
    obtain ⟨j,_,rfl⟩ := mem_image.mp hy
    exact point_apart (mt (congrArg point) e)
  · rintro k ⟨S,rfl,h,a⟩
    exact spheres S h a

end
end EpsNets3D.Transversals.Kissing
