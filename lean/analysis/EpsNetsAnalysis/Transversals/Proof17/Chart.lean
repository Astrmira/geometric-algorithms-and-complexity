module

public import EpsNetsAnalysis.Transversals.Remaining.RecordExtremum

@[expose] public section
namespace EpsNets3D.Transversals.Records.Atlas
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

abbrev Plane := ℝ × ℝ
abbrev Axes := Plane × ℝ

/-- 平面地图的四色性质。只要求两个区域单独相邻处的颜色不同。 -/
def Plane4 : Prop :=
  ∀ {A : Type} [Fintype A] (U : A → Set Plane),
    (∀ i, (U i).Nonempty) → (∀ i, IsOpen (U i)) → (∀ i, IsPreconnected (U i)) →
    (∀ i j, (U i ∩ U j).Nonempty → i = j) →
    ∃ c : A → Fin 4, ∀ i j, i ≠ j →
      (∃ x : Plane, x ∈ closure (U i) ∧ x ∈ closure (U j) ∧
        ∀ k, x ∈ closure (U k) → k = i ∨ k = j) → c i ≠ c j

def north : Axes := ((0,0),1)

theorem frame {a : Score} (b : a ≠ 0) : ∃ e : Axes ≃ₗ[ℝ] Score, e north = a := by
  let f := LinearEquiv.ofFinrankEq (R:=ℝ) Axes Score (by
    rw [Module.finrank_prod,Module.finrank_prod,Module.finrank_self,Module.finrank_linearMap,
        Module.finrank_self,finrank_euclideanSpace,Fintype.card_fin])
  have n : f north ≠ 0 := fun h => (show north ≠ 0 by simp [north]) (f.map_eq_zero_iff.mp h)
  let l := LinearEquiv.toSpanNonzeroSingleton ℝ Score (f north) n
  let r := LinearEquiv.toSpanNonzeroSingleton ℝ Score a b
  obtain ⟨g,h⟩ := Submodule.exists_linearEquiv_restrict_eq (l.symm.trans r)
  refine ⟨f.trans g,?_⟩
  have t := h (l 1)
  rw [LinearEquiv.trans_apply,l.symm_apply_apply] at t
  simpa only [LinearEquiv.trans_apply,l,r,LinearEquiv.toSpanNonzeroSingleton_one] using t.symm

def lift (p : Plane) : Axes := (p,p.1^2+p.2^2-1)
def radius (x : Axes) := (Real.sqrt (x.2^2+4*(x.1.1^2+x.1.2^2))-x.2)/2
def proj (x : Axes) : Plane := (x.1.1/radius x,x.1.2/radius x)

theorem outside (x : Axes) (h : ∀ t : ℝ, 0 ≤ t → x ≠ t • north) : 0 < radius x := by
  by_contra! z
  unfold radius at z
  have a := Real.sqrt_nonneg (x.2^2+4*(x.1.1^2+x.1.2^2))
  have b := Real.sq_sqrt (show 0 ≤ x.2^2+4*(x.1.1^2+x.1.2^2) by positivity)
  have u := pow_le_pow_left₀ a (show Real.sqrt (x.2^2+4*(x.1.1^2+x.1.2^2)) ≤ x.2 by linarith) 2
  apply h x.2 (by linarith)
  exact Prod.ext (Prod.ext (by simp [north];nlinarith [sq_nonneg x.1.2])
    (by simp [north];nlinarith [sq_nonneg x.1.1])) (by simp [north])

theorem chart_eq {x : Axes} (h : 0 < radius x) : radius x • lift (proj x) = x := by
  have k : x.1.1^2+x.1.2^2-(radius x)^2 = x.2 * radius x := by
    unfold radius
    nlinarith [Real.sq_sqrt (show 0 ≤ x.2^2+4*(x.1.1^2+x.1.2^2) by positivity)]
  refine Prod.ext (Prod.ext ?_ ?_) ?_ <;>
    simp only [lift,proj,Prod.smul_fst,Prod.smul_snd,smul_eq_mul]
  · field_simp
  · field_simp
  field_simp
  nlinarith

theorem right (p : Plane) : proj (lift p) = p := by
  have r : radius (lift p) = 1 := by
    unfold radius lift
    dsimp
    rw [show (p.1^2+p.2^2-1)^2+4*(p.1^2+p.2^2) = (p.1^2+p.2^2+1)^2 by ring,
      Real.sqrt_sq (by positivity)]
    ring
  unfold proj
  rw [r,div_one,div_one]
  rfl

theorem proj_cont {x : Axes} (h : 0 < radius x) : ContinuousAt proj x := by
  have g : Continuous radius := by unfold radius;fun_prop
  exact ((continuous_fst.fst.continuousAt.div g.continuousAt h.ne')).prodMk_nhds
    (continuous_fst.snd.continuousAt.div g.continuousAt h.ne')

theorem lift_cont : Continuous lift := by unfold lift;fun_prop

end
end EpsNets3D.Transversals.Records.Atlas
