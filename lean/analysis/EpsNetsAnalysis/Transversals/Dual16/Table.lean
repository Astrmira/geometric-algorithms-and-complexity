module

public import EpsNetsAnalysis.Transversals.Profile.Threshold

@[expose] public section

namespace EpsNets3D.Transversals.Dual16
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology Switch Switch.Wire Profile

variable {A J : Type} [Fintype J] {G : Chip A} {c : Code A}

/-- 样本是开椭圆，查询是平面点。 -/
def dual (q : ℝ × ℝ) (E : ContinuousAxisEllipse2 ℝ) := E.contains q

/-- 用横向系数归一化，余下四个参数作为点坐标。 -/
theorem lift : Shallow.Lifted dual 4 := by
  refine ⟨fun e => SampleBound.functional5 (e.bt/e.al) (2*e.cx)
    (2*e.bt*e.cy/e.al) ((e.rSq-e.al*e.cx^2-e.bt*e.cy^2)/e.al) 1,
    ![0,0,0,0,1],fun _ => by simp [SampleBound.functional5],?_⟩
  intro q
  refine ⟨![-q.2^2,q.1,q.2,1,-q.1^2],false,?_⟩
  intro e
  simp [dual,ContinuousAxisEllipse2.contains,SampleBound.functional5]
  have h := e.al_pos
  field_simp
  constructor <;> intro u <;> linarith

/-- 横向截距由标号的独立扰动决定。 -/
def label {w : ℝ} (h : 0 < w) (v : ℝ) : ContinuousAxisEllipse2 ℝ :=
  ⟨w^2,1,1/(8*w),v,1/64,by positivity,one_pos,by norm_num⟩

theorem test {w t : ℝ} (p : 0 < w) (q : 0 < t) (v y : ℝ) :
    dual (t⁻¹,y) (label p v) ↔ w^2+t^2*(v-y)^2 < w*t*(1/4) := by
  simp only [dual,label,ContinuousAxisEllipse2.contains]
  field_simp
  constructor <;> intro h <;> linarith

theorem trace (h : Fits c G) (a j : J) (x y z : A) (i : ℕ) :
    ∀ᶠ t in 𝓝[>] (0:ℝ), (c.test x z i (fun _ => 1/4)
      (fun t => (ordinate c j (G.move z) t-ordinate c a y t)^2) t ↔
        j=a ∧ z ∈ G.hit x y) := by
  by_cases e : j=a
  · subst j
    simpa only [ordinate,add_sub_add_left_eq_sub,true_and,eq_self_iff_true,mul_one] using
      h.active x y z i (f:=fun _ => 1/4) (g:=fun _ => 1)
        continuousAt_const (by norm_num) (by norm_num) continuousAt_const one_pos
  have ne : ordinate c j (G.move z) 0 - ordinate c a y 0 ≠ 0 := by
    simpa only [ordinate_zero] using sub_ne_zero.mpr (offsets.ne e)
  have cg := ((ordinate_cont c j (G.move z)).continuousAt (x:=0) |>.sub
    (ordinate_cont c a y).continuousAt).pow 2
  exact (c.inactive x z i (f:=fun _ => 1/4) continuousAt_const (by norm_num) cg
    (sq_pos_of_ne_zero ne)).mono fun _ r => iff_of_false r (fun m => e m.1)

theorem tables : Implements dual 1 := by
  intro A I J _ _ _ G l j z
  obtain ⟨c,h⟩ := l.code
  have u := eventually_all.mpr fun a : J => eventually_all.mpr fun x : A =>
    eventually_all.mpr fun y : A => eventually_all.mpr fun i : I =>
      trace h a (j i) x y (z i) (number i)
  have w := eventually_all.mpr fun x : A => (c.base_order x).pos
  have v := eventually_all.mpr fun i : I => (c.site_order (z i) (number i)).pos
  obtain ⟨t,f,p,q,e⟩ := ((c.site_inj z numbers).and (w.and (v.and u))).exists
  refine ⟨fun i => label (q i) (ordinate c (j i) (G.move (z i)) t),?_,?_⟩
  · intro i k b
    have d := congrArg ContinuousAxisEllipse2.al b
    change c.site (z i) (number i) t ^ 2 = c.site (z k) (number k) t ^ 2 at d
    apply f
    exact (sq_eq_sq₀ (q i).le (q k).le).mp d
  intro a x y
  refine ⟨((c.base x t)⁻¹,ordinate c (a 0) (y 0) t),?_⟩
  intro i
  rw [test _ (p x)]
  refine (e (a 0) x (y 0) i).trans ?_
  constructor
  · exact fun r => ⟨0,r⟩
  rintro ⟨k,r⟩
  rwa [Subsingleton.elim k 0] at r

theorem family : Family dual 4 := ⟨by decide,lift,tables⟩

/-- 对偶强网的对数首项系数为一，命中阈值包含等号。 -/
theorem sharp {δ : ℝ} (v : 0 < δ) :
    ∃ T : ℝ,8 ≤ T ∧ ∀ t : ℝ,T ≤ t →
      (↑((1-δ)*(t*log t)) : EReal) ≤ extremalStrongNetSize dual (1/t) ∧
      extremalStrongNetSize dual (1/t) ≤ (↑((1+δ)*(t*log t)) : EReal) := by
  obtain ⟨T,p,h,_⟩ := threshold_profile v
  refine ⟨T,p,fun t u => ?_⟩
  have a := h t u family
  have c : Profile.b 4 = 1 := by norm_num [Profile.b]
  simpa only [lead,c,one_mul] using a

end
end EpsNets3D.Transversals.Dual16
